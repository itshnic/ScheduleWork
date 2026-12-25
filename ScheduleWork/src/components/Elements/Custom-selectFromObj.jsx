import { useState, useRef, useEffect } from "react";
const CustomSelectFromObj = props => {
	const { selectList, selectName, keyForObj, getPerson, lastBlock } = props;
	const [active, setActive] = useState("");
	const [selectValue, setSelectValue] = useState(selectName);
	const selectRef = useRef(null);
	const closeSelect = () => {
		setActive("");
	};

	const openSelect = event => {
		active == "active" ? setActive("") : setActive("active");
	};
	const addSelectValue = event => {
		//console.log(event.target);
		const value = event.target.innerText;
		setSelectValue(value);
		getPerson(keyForObj, value);
		openSelect();
	};
	const showBlock = flag => {
		if (flag == "off") return { display: "none" };
	};
	console.log(active);

	useEffect(() => {
		console.log("test");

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
		<div className={`custom-select ${active}`}>
			<div className="select-header" ref={selectRef} onClick={openSelect}>
				<span className="selected-value">{selectValue}</span>
				<span className="arrow">▼</span>
			</div>
			<ul className="select-options">
				{selectList.map(value => (
					<li
						key={value.id}
						id={value.id}
						onClick={event => addSelectValue(event)}
					>
						{value.name}
					</li>
				))}
				<li
					key={0}
					value={0}
					style={showBlock(lastBlock)}
					onClick={event => addSelectValue(event)}
				>
					{selectName}
				</li>
			</ul>
		</div>
	);
};
export default CustomSelectFromObj;
