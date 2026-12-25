const Button = props => {
	const { name, background, color = "#ffffff", action, widthButton } = props;
	return (
		<button
			onClick={event => {
				action(event);
			}}
			className="button"
			style={{ background: background, color: color, minWidth: widthButton }}
			type="submit"
		>
			{name}
		</button>
	);
};
export default Button;
