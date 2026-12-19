import { logAnalyticsEvent } from "@/lib/analytics";

function DownloadResumeOnClick(source = "unknown") {
  logAnalyticsEvent("download_resume", { source });

  const pdfUrl = "/documents/Tarun_R_S_Resume.pdf";
  const link = document.createElement("a");
  link.href = pdfUrl;
  link.download = "Tarun_R_S_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
export default DownloadResumeOnClick;
