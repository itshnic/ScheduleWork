import Button from "./Elements/Button";
import CustomSelect from "./Elements/Custom-select";

const HeaderTable = props => {
	const {
		getMonth,
		getYear,
		getJobTitle,
		getName,
		year,
		month,
		jobTitle,
		name,
		dataArray,
		years,
		months,
		selectReset,
	} = props;

	const getAllJobTitles = dataArray => {
		const arr = [];
		if (Array.isArray(dataArray)) {
			dataArray.forEach(el => {
				arr.push(el.jobTitle);
			});
		}
		return [...new Set(arr)];
	};
	const getAllNames = dataArray => {
		const arr = [];
		if (Array.isArray(dataArray)) {
			dataArray.forEach(el => {
				arr.push(el.name);
			});
		}
		return [...new Set(arr)];
	};

	const getPerson = (key, value) => {
		switch (key) {
			case "monthNumber":
				getMonth(value);
				break;
			case "year":
				getYear(value);
				break;
			case "jobTitle":
				getJobTitle(value);
				break;
			case "name":
				getName(value);
				break;
			default:
				break;
		}
	};

	return (
		<header>
			<div className="header__head">
				<h1 className="header__title">ТАБЕЛЬ</h1>
				<form action="#" className="select__list">
					<CustomSelect
						selectList={years}
						selectName={year}
						getPerson={getPerson}
						keyForObj="year"
						lastBlock="off"
					/>
					<CustomSelect
						getPerson={getPerson}
						selectList={months}
						keyForObj="monthNumber"
						selectName={month}
						lastBlock="off"
					/>
					<CustomSelect
						selectList={getAllJobTitles(dataArray)}
						keyForObj="jobTitle"
						getPerson={getPerson}
						selectName={jobTitle}
						lastBlock="on"
					/>
					<CustomSelect
						getPerson={getPerson}
						selectList={getAllNames(dataArray)}
						keyForObj="name"
						selectName={name}
						lastBlock="on"
					/>
					<Button action={selectReset} name="Сбросить" background="#1cf556" />
				</form>
			</div>
		</header>
	);
};
export default HeaderTable;
