import { useState, useRef } from "react";
import { toast, Toaster } from "sonner";
import "../App.css";
import { toPng } from "html-to-image";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    jobTitle: "",
    phone: "",
    email: "",
  });

  const isDisabled = Object.values(form).some((value) => !value);

  const previewRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDownload = async () => {
    if (!previewRef.current) return;

    try {
      const dataUrl = await toPng(previewRef.current, {
        cacheBust: true,
        quality: 1,
      });

      const link = document.createElement("a");
      link.download = "signature.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.log(error);
      toast.error("Download failed", {
        position: "top-right",
        className: "bg-red-50",
        style: {
          color: "rgb(220 38 38)",
          border: "1px solid rgb(239 68 68)",
        },
      });
    }
  };

  const html = `
       <table
        cellpadding="0"
        cellspacing="0"
        style="
          font-family: Arial, sans-serif;
          font-size: 12px;
          line-height: 1.4;
          width: 600px;
          max-width: 600px;
          border-collapse: collapse;
          border-spacing: 0;
        "
      >
        <tr>
          <!-- Left cell -->
          <td
            width="220"
            valign="middle"
            style="text-align: center; vertical-align: middle; padding: 20px"
          >
            <table
              cellpadding="0"
              cellspacing="0"
              align="center"
              style="text-align: center"
            >
              <tr>
                <td style="text-align: center">
                  <table
                    cellpadding="0"
                    cellspacing="0"
                    style="margin-top: 20px"
                  >
                    <tr>
                      <td style="padding-right: 6px">
                             <img 
   src="https://tag-signature.s3.eu-west-1.amazonaws.com/TH+Logo+2+1+(1).png"
   style="display:block; width:186px; height:auto; margin:0 auto;"
   alt="Logo"
 />
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding-top: 6px; text-align: center">
                  <table cellpadding="0" cellspacing="0" align="center">
                    <tr>
                      <td style="padding-right: 6px">
                        <a
                          href="https://www.facebook.com/transalliancecapital?mibextid=wwXIfr&rdid=TbSMUnFhQh3B0Zcq&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F14MoNq1o8Tn%2F%3Fmibextid%3DwwXIfr#"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Facebook.png"
                            width="16"
                            height="16"
                            alt="Facebook"
                        /></a>
                      </td>
                      <td style="padding-right: 6px">
                        <a
                          href="https://www.threads.com/@transallianceholdings?igshid=NTc4MTIwNjQ2YQ=="
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Thread.png"
                            width="16"
                            height="16"
                            alt="Thread"
                        /></a>
                      </td>
                      <td style="padding-right: 6px">
                        <a
                          href="https://www.linkedin.com/company/transalliancegroup/"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Linkedin.png"
                            width="16"
                            height="16"
                            alt="LinkedIn"
                        /></a>
                      </td>
                      <td>
                        <a
                          href="https://www.instagram.com/transallianceholdings/"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Instagram.png"
                            width="16"
                            height="16"
                            alt="Instagram"
                        /></a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>

          <!-- Right cell -->
          <td valign="top" style="border-left: 1px solid #333; padding: 20px">
            ${
              form.name
                ? `
            <p
              style="
                margin: 0;
                color: #064c91;
                font-weight: 700;
                font-size: 16px;
              "
            >
              ${form.name}
            </p>
            `
                : ""
            } ${
    form.jobTitle
      ? `
            <p style="margin: 0; color: #808080; font-size: 12px">
              ${form.jobTitle}
            </p>
            `
      : ""
  } ${
    form.phone
      ? `
            <table cellpadding="0" cellspacing="0" style="margin-top: 20px">
              <tr>
                <td style="padding-right: 6px">
                  <img
                    src="https://tag-signature.s3.eu-west-1.amazonaws.com/Phone+icon.png"
                    width="10"
                    height="10"
                  />
                </td>
                <td>
                  <a
                    href="tel:${form.phone}"
                    style="color: #333333; text-decoration: none"
                    >${form.phone}</a
                  >
                </td>
              </tr>
            </table>
            `
      : ""
  } ${
    form.email
      ? `
            <table cellpadding="0" cellspacing="0" style="margin-top: 4px">
              <tr>
                <td style="padding-right: 6px">
                  <img
                    src="https://tag-signature.s3.eu-west-1.amazonaws.com/mail+icon.png"
                    width="10"
                    height="10"
                  />
                </td>
                <td>
                  <a
                    href="mailto:${form.email}"
                    style="color: #333333; text-decoration: none"
                    >${form.email}</a
                  >
                </td>
              </tr>
            </table>
            `
      : ""
  }

            <table cellpadding="0" cellspacing="0" style="margin-top: 4px">
              <tr>
                <td style="padding-right: 6px">
                  <img
                    src="https://tag-signature.s3.eu-west-1.amazonaws.com/Website+icon.png"
                    width="10"
                    height="10"
                  />
                </td>
                <td>
                  <a
                    href="https://www.transalliance.ng"
                    style="color: #333333; text-decoration: none"
                    >www.transalliance.ng</a
                  >
                </td>
              </tr>
            </table>

            <table cellpadding="0" cellspacing="0" style="margin-top: 4px">
              <tr>
                <td style="padding-right: 6px">
                  <img
                    src="https://tag-signature.s3.eu-west-1.amazonaws.com/Location+icon.png"
                    width="10"
                    height="10"
                  />
                </td>
                <td>
                  <p style="margin: 0; color: #333333">
                    200C Muri Okunola Street, Victoria Island, Lagos
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td colspan="2" style="padding-top: 20px">
            <img
              src="https://tag-signature.s3.eu-west-1.amazonaws.com/footer.png"
              style="width: 100%; height: 11px; display: block"
            />
          </td>
        </tr>
      </table>
`;

  const handleCopy = async () => {
    if (previewRef.current) {
      const range = document.createRange();
      range.selectNode(previewRef.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        document.execCommand("copy");
        selection.removeAllRanges();
        toast.success("Copied", {
          position: "top-right",
          className: "bg-green-50",
          style: {
            color: "rgb(22 163 74)",
            border: "1px solid rgb(34 197 94)",
          },
        });
      } catch (err) {
        alert("❌ Copy failed. Try selecting and copying manually.");
      }
    }
  };

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "40px auto",
        padding: 20,
        fontFamily: "Inter",
      }}
    >
      <Toaster />
      <h2>Email Signature Generator</h2>

      <div style={{ display: "grid", gap: 10, width: "100%" }}>
        {["name", "jobTitle", "phone", "email"].map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field}
            value={form[field]}
            onChange={handleChange}
            style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
          />
        ))}
      </div>

      <h3 style={{ marginTop: 20 }}>Preview:</h3>
      <div
        ref={previewRef}
        style={{
          padding: "25px 0 0",
          background: "#fafafa",
          display: "inline-block",
          justifyContent: "center",
          marginBottom: 10,
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        {/* <button
          onClick={() => (isDisabled ? "" : handleCopy())}
          style={{
            padding: "8px 16px",
            background: "#013941",
            color: "#fff",
            borderRadius: 6,
            opacity: isDisabled ? 0.5 : 1,
            cursor: isDisabled ? "not-allowed" : "pointer",
          }}
        >
          Copy Signature
        </button> */}

        <button
          onClick={() => (isDisabled ? "" : handleDownload())}
          style={{
            padding: "8px 16px",
            background: "#0A6C91",
            color: "#fff",
            borderRadius: 6,
            opacity: isDisabled ? 0.5 : 1,
            cursor: isDisabled ? "not-allowed" : "pointer",
          }}
        >
          Download Signature
        </button>
      </div>
    </div>
  );
}
