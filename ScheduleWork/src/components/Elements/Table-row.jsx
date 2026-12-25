import { useState } from "react";

const TableRow = props => {
	const { person, countDay, columnNameSummary, open } = props;

	const renderDaysInTable = (countDay, chart) => {
		const itemsToRender = [];
		for (let i = 1; i <= countDay; i++) {
			if (chart && chart[i]) {
				itemsToRender.push(chart[i]);
			} else {
				itemsToRender.push("");
			}
		}
		return itemsToRender;
	};

	const renderPerson = person => {
		return Object.values(person).filter(el => typeof el !== "object");
	};
	const cellColor = item => {
		if (typeof item === "number") {
			return { background: "green", color: "white" };
		} else {
			switch (item.toLowerCase()) {
				case "д":
					return { background: "yellow" };
				case "с":
					return { background: "blue" };
				case "у":
					return { background: "red" };
			}
		}
	};
	return (
		<div className="header__main">
			<ul className="main__list _start ">
				{renderPerson(person).map((item, index) => (
					<li
						className="main__list _startItem"
						onClick={event => open(event, true)}
						data-table="tableCell"
						key={item + "-" + index}
					>
						{item}
					</li>
				))}
			</ul>
			<ul
				className="main__list _days"
				style={{
					gridTemplateColumns: `repeat(${countDay}, 1fr)`,
				}}
			>
				{renderDaysInTable(countDay, person.chart).map((item, index) => (
					<li
						className="main__list _daysItem"
						style={cellColor(item)}
						key={item + "-" + index}
						onClick={event => open(event, false)}
					>
						{item}
					</li>
				))}
			</ul>
			<ul className="main__list _end">
				{columnNameSummary.map((item, index) => (
					<li className="main__list _endItem" key={item + "-" + index}></li>
				))}
			</ul>
		</div>
	);
};
export default TableRow;
