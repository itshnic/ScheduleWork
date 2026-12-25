const TableRowHead = props => {
	const date = new Date();
	const { columnNameFopPerson, countDay, columnNameSummary, open } = props;
	const renderDaysInTable = countDay => {
		const itemsToRender = [];
		for (let i = 1; i <= countDay; i++) {
			itemsToRender.push(<li key={i}>{i}</li>);
		}
		return itemsToRender;
	};
	return (
		<div className="header__main">
			<ul className="main__list _start ">
				{columnNameFopPerson.map(item => (
					<li key={item}>{item}</li>
				))}
			</ul>
			<ul
				className="main__list _days"
				style={{
					gridTemplateColumns: `repeat(${countDay}, 1fr)`,
				}}
			>
				{renderDaysInTable(countDay)}
			</ul>
			<ul className="main__list _end">
				{columnNameSummary.map(item => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</div>
	);
};
export default TableRowHead;
