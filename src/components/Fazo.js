import { useState, useRef } from "react";
import { toast, Toaster } from "sonner";
import "../App.css";
import { toPng } from "html-to-image";

export default function Fazo() {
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
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          font-size: 12px;
          line-height: 1.4;
          width: 700px;
          height: 200px;
          max-width: 700px;
          border-collapse: collapse;
          border-spacing: 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
        "
      >
        <tr>
          <!-- Left cell -->
          <td
            width="238"
            valign="middle"
            style="text-align: center; vertical-align: middle; padding: 20px;"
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
                      <td style="padding-right: 6px; padding-bottom: 5px">
                             <img 
   src="https://tag-signature.s3.eu-west-1.amazonaws.com/fazo-Logo2.svg"
   style="display:block; width:151px; height:auto; margin:0 auto;"
   alt="Logo"
 />
 <p style="font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; font-size: 13px; font-weight: 700; color: #020071; margin-top: 2px; ">Travels and Hospitality</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style=" text-align: center">
                  <table cellpadding="0" cellspacing="0" align="center">
                    <tr>
                      <td style="padding-right: 6px">
                        <a
                          href="https://www.facebook.com/fazotravelservices/"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Fazo-facebook.png"
                            width="20"
                            height="20"
                            alt="Facebook"
                        /></a>
                      </td>
                      <td style="padding-right: 6px">
                        <a
                          href="https://www.threads.com/@fazotravels.ng"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Fazo-thread.png"
                            width="20"
                            height="20"
                            alt="Thread"
                        /></a>
                      </td>
                      <td style="padding-right: 6px">
                        <a
                          href="https://www.linkedin.com/company/fazotravels/"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Fazo-linkedin.png"
                            width="20"
                            height="20"
                            alt="LinkedIn"
                        /></a>
                      </td>
                      <td>
                        <a
                          href="https://www.instagram.com/fazotravels.ng/"
                          target="_blank"
                          ><img
                            src="https://tag-signature.s3.eu-west-1.amazonaws.com/Fazo-Instagram.png"
                            width="20"
                            height="20"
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

          <td valign="top" style="
  width: 403px; 
  height: 200px; 
  padding-left: 30px;
  padding-top: 20px;
  padding-bottom: 20px;
  background-image: url('https://tag-signature.s3.eu-west-1.amazonaws.com/fazobg.png'); 
  background-size: 100% 100%; 
  background-repeat: no-repeat; 
  background-position: top left;
  border-left: 7px solid #0153FD;
  box-sizing: border-box;
">
            ${
              form.name
                ? `
            <p
              style="
                margin: 0;
                color: #fff;
                font-weight: 700;
                font-size: 32px;
                line-height:
              "
            >
              ${form.name}
            </p>
            `
                : ""
            } ${
    form.jobTitle
      ? `
            <p style="margin: 0; padding-bottom: 5px; color: #3FBFFD; font-size: 17px; font-weight: 400;">
              ${form.jobTitle}
            </p>
            <div style="width: 44px; height: 3px; background-color: #3FBFFD; margin-bottom: 25px;"></div>
            <div style="width: 240px; height: 1px; background-color: #D9D9D9; margin-top: -27px;"></div>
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
                    style="filter: brightness(0) invert(1);"
                  />
                </td>
                <td>
                  <a
                    href="tel:${form.phone}"
                    style="color: #fff; text-decoration: none"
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
                    style="filter: brightness(0) invert(1);"
                  />
                </td>
                <td>
                  <a
                    href="mailto:${form.email}"
                    style="color: #fff; text-decoration: none"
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
                    style="filter: brightness(0) invert(1);"
                  />
                </td>
                <td>
                  <a
                    href="https://www.transalliance.ng"
                    style="color: #fff; text-decoration: none"
                    >www.fazotravels.ng</a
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
                    style="filter: brightness(0) invert(1);"
                  />
                </td>
                <td>
                  <p style="margin: 0; color: #fff">
                    200C Muri Okunola Street, Victoria Island, Lagos
                  </p>
                </td>
              </tr>
            </table>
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
          //   padding: "25px 0 0",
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
