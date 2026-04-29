interface Props {
	error: string | null;
  }
  
  const ErrorDisplay: React.FC<Props> = ({ error }) => {
	if (!error) return null;
  
	return (
	  <div
		role="alert"
		className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium"
		style={{
		  backgroundColor: "rgba(244, 63, 94, 0.06)",
		  borderColor: "rgba(244, 63, 94, 0.2)",
		  color: "var(--color-danger)",
		  animation: "fade-up 0.3s ease both",
		}}
	  >
		<span className="flex-shrink-0 text-base">!</span>
		{error}
	  </div>
	);
  };
  
  export default ErrorDisplay;