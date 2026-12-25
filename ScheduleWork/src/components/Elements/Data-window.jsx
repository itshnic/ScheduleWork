import { useRef, useEffect } from "react";

const DataWindow = props => {
	const { openBlock, children, windowPos, closeBlock, eventBlock } = props;
	const blockRef = useRef(null);

	useEffect(() => {
		const handleClickOutside = event => {
			const checkTruth = eventBlock ? event.pageX == eventBlock.pageX : false;
			const buttonAdd = event.target.innerHTML === "Добавить";
			const tableCell =
				event.target.dataset.table === "tableCell" ? true : false;

			if (
				blockRef.current &&
				!blockRef.current.contains(event.target) &&
				!checkTruth &&
				!buttonAdd &&
				!tableCell
			) {
				closeBlock();
			}
		};
		document.addEventListener("click", handleClickOutside);
		return () => {
			document.removeEventListener("click", handleClickOutside);
		};
	}, [openBlock]);

	return (
		<div
			className={`dataWindow-container ${openBlock}`}
			style={{
				left: windowPos.x,
				top: windowPos.y,
			}}
			ref={blockRef}
		>
			<div className="dataWindow">
				<div className="dataWindow__header">
					<span>10.12.2026</span>
					<span className="close" onClick={closeBlock}></span>
				</div>
				{children}
			</div>
		</div>
	);
};
export default DataWindow;
