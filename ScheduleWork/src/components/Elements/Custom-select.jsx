import { useState, useRef, useEffect } from "react";
const CustomSelect = props => {
	const { selectList, selectName, keyForObj, getPerson, lastBlock } = props;

	const [active, setActive] = useState("");
	const selectRef = useRef(null);
	const closeSelect = () => {
		setActive("");
	};
	const openSelect = event => {
		active == "active" ? setActive("") : setActive("active");
	};
	const addSelectValue = event => {
		const value = event.target.innerText;
		getPerson(keyForObj, value);
		openSelect();
	};
	const showBlock = flag => {
		if (flag == "off") return { display: "none" };
	};

	useEffect(() => {
		//console.log("test");

		const handleClickOutside = event => {
			if (selectRef.current && !selectRef.current.contains(event.target)) {
				closeSelect();
			}
		};
		document.addEventListener("click", handleClickOutside);
		return () => {
			document.removeEventListener("click", handleClickOutside);
		};
	}, [active]);

	return (
		<div className={`custom-select ${active}`} ref={selectRef}>
			<div className="select-header" onClick={event => openSelect(event)}>
				<span className="selected-value">{selectName}</span>
				<span className="arrow">▼</span>
			</div>
			<ul className="select-options">
				{selectList.map((value, index) => (
					<li key={index + 1} onClick={event => addSelectValue(event)}>
						{value}
					</li>
				))}{" "}
				<li
					key={0}
					value={0}
					style={showBlock(lastBlock)}
					onClick={event => addSelectValue(event)}
				>
					{"Все"}
				</li>
			</ul>
		</div>
	);
};
export default CustomSelect;
