import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form } from "react-bootstrap";
import "./PostUser.css";
import GlowingCard from "../../components/GlowingCard";

const PostUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_local: "",
    department: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormError(null);
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) {
      setPhotoFile(f);
      const url = URL.createObjectURL(f);
      setPhotoPreview(url);
      setFormError(null);
    } else {
      setPhotoFile(null);
      setPhotoPreview(null);
    }
  };

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    // Pakistan-only validation: expect 10 digits for local number (after trimming leading 0)
    const local = (formData.phone_local || "").toString();
    const digitsOnly = local.replace(/\D/g, "");
    const stripped = digitsOnly.replace(/^0+/, "");
    // Pakistani mobile numbers are typically 10 digits (e.g., 3001234567)
    if (stripped.length !== 10) {
      setFormError(
        "Please enter a valid Pakistan local number (10 digits, e.g. 3001234567)."
      );
      return;
    }

    // compose E.164 phone number with +92 prefix
    const phoneE164 = `+92${stripped}`;

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: phoneE164,
      department: formData.department,
      photoName: photoFile ? photoFile.name : null,
    };

    setIsSubmitting(true);
    try {
      // helper to make a request and parse potential error body
      const doPost = async (url) => {
        // eslint-disable-next-line no-console
        console.log("Posting to", url, payload);
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        return res;
      };

      const response = await doPost("http://localhost:8080/api/employees");

      if (!response.ok) {
        // try to parse JSON error body, fall back to text
        let errBody = null;
        try {
          errBody = await response.json();
        } catch (e) {
          try {
            errBody = await response.text();
          } catch (ee) {
            errBody = String(response.statusText || response.status);
          }
        }
        const msg =
          typeof errBody === "string" ? errBody : JSON.stringify(errBody);
        throw new Error(`Server ${response.status}: ${msg}`);
      }

      const data = await response.json();
      // eslint-disable-next-line no-console
      console.log("Employee created", data);
      navigate("/");
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("error creating employee: ", error);
      // Friendly message with hint for common issues
      const userMsg =
        error && error.message
          ? error.message
          : "Failed to create employee. Check server and CORS settings.";
      setFormError(
        userMsg +
          "\n(If the backend is running on a different port/path, update the endpoint.)"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="post-user-page">
      <div className="post-user-container">
        <GlowingCard glowColor="#FFD300" className="post-card">
          <div className="post-card-inner">
            <div className="post-visual" aria-hidden="true">
              {/* show selected photo on the left side of the visual card; otherwise show decorative svg */}
              {photoPreview ? (
                <div className="photo-card">
                  <img
                    src={photoPreview}
                    alt="selected"
                    className="photo-large"
                  />
                  <div className="photo-card-text">
                    <div className="photo-title">New employee</div>
                    <div className="photo-sub">
                      {photoFile ? photoFile.name : "Add details on the right"}
                    </div>
                  </div>
                </div>
              ) : (
                <svg
                  viewBox="0 0 200 140"
                  className="illustration"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="0"
                    y="0"
                    width="200"
                    height="140"
                    rx="14"
                    fill="rgba(255,255,255,0.02)"
                  />
                  <circle cx="46" cy="46" r="18" fill="rgba(255,211,0,0.14)" />
                  <rect
                    x="78"
                    y="30"
                    width="92"
                    height="12"
                    rx="6"
                    fill="rgba(255,255,255,0.06)"
                  />
                  <rect
                    x="78"
                    y="52"
                    width="64"
                    height="10"
                    rx="5"
                    fill="rgba(255,255,255,0.04)"
                  />
                </svg>
              )}
            </div>

            <div className="post-form">
              <h1>Create Employee</h1>
              <p className="subtitle">
                Add a new team member — quick and easy.
              </p>
              <Form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group" style={{ gridColumn: "span 2" }}>
                  <label className="label">Photo</label>
                  <div className="photo-input">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="photo-file-input"
                    />
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="preview"
                        className="photo-preview"
                      />
                    ) : (
                      <div className="photo-placeholder">No photo selected</div>
                    )}
                  </div>
                </div>
                <Form.Group controlId="name" className="form-group">
                  <Form.Label className="label">Full name</Form.Label>
                  <Form.Control
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="e.g. Jane Doe"
                    required
                    className="form-input"
                  />
                </Form.Group>

                <Form.Group controlId="email" className="form-group">
                  <Form.Label className="label">Email</Form.Label>
                  <Form.Control
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    type="email"
                    placeholder="you@company.com"
                    required
                    className="form-input"
                  />
                </Form.Group>

                <Form.Group controlId="phone" className="form-group">
                  <Form.Label className="label">Phone</Form.Label>
                  <div className="phone-input">
                    <span className="phone-prefix">+92</span>
                    <Form.Control
                      name="phone_local"
                      value={formData.phone_local}
                      onChange={handleInputChange}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="300 1234567"
                      className="form-input phone-local"
                    />
                  </div>
                </Form.Group>

                <Form.Group controlId="department" className="form-group">
                  <Form.Label className="label">Department</Form.Label>
                  <Form.Control
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="e.g. Engineering"
                    className="form-input"
                  />
                </Form.Group>

                <div className="form-actions">
                  {formError && <div className="form-error">{formError}</div>}
                  <button
                    type="submit"
                    className="btn-cta"
                    disabled={isSubmitting}
                  >
                    {isSubmitting && (
                      <span className="btn-spinner" aria-hidden="true" />
                    )}
                    {isSubmitting ? "Creating..." : "Create Employee"}
                  </button>
                </div>
              </Form>
            </div>
          </div>
        </GlowingCard>
      </div>
    </div>
  );
};

export default PostUser;
