import { useState } from "react";
import IndustrySidebar from "./IndustrySidebar";
import "./IndustryDashboard.css";

function IndustrySettings() {
  const [notifications, setNotifications] = useState(true);
  const [applicationAlerts, setApplicationAlerts] = useState(true);
  const [matchingAlerts, setMatchingAlerts] = useState(true);
  const [collaborationAlerts, setCollaborationAlerts] = useState(false);

  return (
    <div className="industry-page">
      <IndustrySidebar />

      <main className="industry-main">
        <header className="industry-header">
          <div>
            <p className="industry-eyebrow">ACCOUNT</p>
            <h1>Industry Settings</h1>
            <p>
              Manage your company account, recruitment preferences,
              notifications and platform settings.
            </p>
          </div>
        </header>

        {/* Account Information */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">ACCOUNT</p>
              <h2>Account Information</h2>
            </div>

            <button className="industry-view-button">
              Edit Details →
            </button>
          </div>

          <div className="industry-profile-grid">
            <div className="industry-profile-field">
              <span>Organization</span>
              <strong>TechNova Solutions</strong>
            </div>

            <div className="industry-profile-field">
              <span>Account Type</span>
              <strong>Industry Partner</strong>
            </div>

            <div className="industry-profile-field">
              <span>Account Administrator</span>
              <strong>Industry Admin</strong>
            </div>

            <div className="industry-profile-field">
              <span>Email</span>
              <strong>admin@technova.example</strong>
            </div>
          </div>
        </section>

        {/* Recruitment Preferences */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">RECRUITMENT</p>
              <h2>Recruitment Preferences</h2>
            </div>
          </div>

          <div className="industry-settings-list">
            <div className="industry-settings-row">
              <div>
                <strong>Preferred Candidate Type</strong>
                <p>
                  Students, freshers and early-career professionals
                </p>
              </div>

              <select defaultValue="Students & Freshers">
                <option>Students & Freshers</option>
                <option>Experienced Professionals</option>
                <option>Both</option>
              </select>
            </div>

            <div className="industry-settings-row">
              <div>
                <strong>Primary Hiring Domains</strong>
                <p>
                  Domains used for candidate recommendations
                </p>
              </div>

              <select defaultValue="Software & Technology">
                <option>Software & Technology</option>
                <option>Data & Analytics</option>
                <option>Cloud & Infrastructure</option>
                <option>Research & Development</option>
              </select>
            </div>

            <div className="industry-settings-row">
              <div>
                <strong>Minimum Profile Match</strong>
                <p>
                  Minimum matching score for recommendations
                </p>
              </div>

              <select defaultValue="70%">
                <option>60%</option>
                <option>70%</option>
                <option>80%</option>
                <option>90%</option>
              </select>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">NOTIFICATIONS</p>
              <h2>Notification Preferences</h2>
            </div>
          </div>

          <div className="industry-settings-list">
            <div className="industry-settings-row">
              <div>
                <strong>Platform Notifications</strong>
                <p>
                  Receive important updates from SkillBridge
                </p>
              </div>

              <label className="industry-toggle">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={() =>
                    setNotifications(!notifications)
                  }
                />
                <span></span>
              </label>
            </div>

            <div className="industry-settings-row">
              <div>
                <strong>Application Alerts</strong>
                <p>
                  Get notified when candidates apply to opportunities
                </p>
              </div>

              <label className="industry-toggle">
                <input
                  type="checkbox"
                  checked={applicationAlerts}
                  onChange={() =>
                    setApplicationAlerts(!applicationAlerts)
                  }
                />
                <span></span>
              </label>
            </div>

            <div className="industry-settings-row">
              <div>
                <strong>Candidate Matching Alerts</strong>
                <p>
                  Receive updates about new matching candidates
                </p>
              </div>

              <label className="industry-toggle">
                <input
                  type="checkbox"
                  checked={matchingAlerts}
                  onChange={() =>
                    setMatchingAlerts(!matchingAlerts)
                  }
                />
                <span></span>
              </label>
            </div>

            <div className="industry-settings-row">
              <div>
                <strong>Collaboration Alerts</strong>
                <p>
                  Updates about academia-industry collaboration requests
                </p>
              </div>

              <label className="industry-toggle">
                <input
                  type="checkbox"
                  checked={collaborationAlerts}
                  onChange={() =>
                    setCollaborationAlerts(!collaborationAlerts)
                  }
                />
                <span></span>
              </label>
            </div>
          </div>
        </section>

        {/* Privacy & Security */}
        <section className="industry-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">SECURITY</p>
              <h2>Privacy & Security</h2>
            </div>
          </div>

          <div className="industry-security-list">
            <button>
              <div>
                <strong>Change Password</strong>
                <span>
                  Update your account password
                </span>
              </div>

              <span>→</span>
            </button>

            <button>
              <div>
                <strong>Two-Factor Authentication</strong>
                <span>
                  Add an additional layer of account security
                </span>
              </div>

              <span>→</span>
            </button>

            <button>
              <div>
                <strong>Manage Company Documents</strong>
                <span>
                  Control access to uploaded organization documents
                </span>
              </div>

              <span>→</span>
            </button>

            <button>
              <div>
                <strong>Data & Privacy</strong>
                <span>
                  Manage organization data and privacy preferences
                </span>
              </div>

              <span>→</span>
            </button>
          </div>
        </section>

        {/* Save */}
        <section className="industry-form-actions">
          <button className="industry-secondary-button">
            Cancel
          </button>

          <button className="industry-primary-button">
            Save Changes →
          </button>
        </section>

        {/* Danger Zone */}
        <section className="industry-card industry-danger-card">
          <div className="industry-card-header">
            <div>
              <p className="industry-card-label">ACCOUNT CONTROL</p>
              <h2>Danger Zone</h2>
            </div>
          </div>

          <div className="industry-danger-content">
            <div>
              <strong>Deactivate Industry Account</strong>
              <p>
                Temporarily disable this company account and hide its
                opportunities from students.
              </p>
            </div>

            <button className="industry-danger-button">
              Deactivate Account
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default IndustrySettings;