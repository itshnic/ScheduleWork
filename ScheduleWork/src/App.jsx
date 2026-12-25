import HeaderTable from "./components/Header-table";
import MainTable from "./components/Main-table";
import FooterTable from "./components/Footer-table";
import { useState, useContext } from "react";
import { ContextStaff, Month } from "./context/ContextDate";

function App() {
	const date = new Date();
	const employee = useContext(ContextStaff);
	const monthWithNumber = useContext(Month);
	const [year, setYear] = useState(date.getFullYear());
	const [month, setMonth] = useState(
		date.toLocaleString("ru-RU", { month: "long" }),
	);
	const [jobTitle, setJobTitle] = useState("Все");
	const [name, setName] = useState("Все");
	const [eventFooter, setEventFooter] = useState("");

	const clickButtonFooter = event => {
		setEventFooter(event.target.innerHTML);
		setTimeout(() => setEventFooter(""), 100);
	};
	function getDaysInMonth(year, month, monthWithNumber) {
		for (const el of monthWithNumber) {
			if (el.name == month.toLowerCase())
				return new Date(year, el.id, 0).getDate();
		}
		return 0;
	}
	const getYear = year => {
		setYear(year);
	};
	const getAllYears = data => {
		const arr = [];
		for (const key in data) {
			arr.push(key);
		}
		return [...new Set(arr)];
	};
	const getAllMonths = (data, year) => {
		const arr = [];
		if (data[year])
			for (const key in data[year]) {
				arr.push(key);
			}
		return [...new Set(arr)];
	};

	const getMonth = (month, months) => {
		if (!month) {
			const filterMonth = months.filter(item => item.id == date.getMonth());
			month = filterMonth.name;
		}
		setMonth(month.toLowerCase());
	};
	const getJobTitle = jobTitle => {
		setJobTitle(jobTitle);
	};
	const getName = name => {
		setName(name);
	};

	const findData = (initialData = {}, jobTitle, name) => {
		let arr = [];
		if (initialData) {
			if (jobTitle != "Все" && name == "Все") {
				arr = initialData.filter(item => item.jobTitle == jobTitle);
			} else if (jobTitle == "Все" && name != "Все") {
				arr = initialData.filter(item => item.name == name);
			} else if (jobTitle != "Все" && name != "Все") {
				arr = initialData.filter(item => item.jobTitle == jobTitle);
				arr = arr.filter(item => item.name == name);
			} else arr = initialData;
		}
		return arr;
	};
	const selectReset = event => {
		event.preventDefault();
		setYear(date.getFullYear());
		setMonth(date.toLocaleString("ru-RU", { month: "long" }));
		setJobTitle("Все");
		setName("Все");
	};
	const dataArray = findData(employee[year][month], jobTitle, name);

	return (
		<>
			<HeaderTable
				year={year}
				month={month}
				jobTitle={jobTitle}
				name={name}
				years={getAllYears(employee)}
				months={getAllMonths(employee, year)}
				dataArray={dataArray}
				getMonth={getMonth}
				getYear={getYear}
				getJobTitle={getJobTitle}
				getName={getName}
				selectReset={selectReset}
			/>
			<MainTable
				dataArray={dataArray}
				countDay={getDaysInMonth(year, month, monthWithNumber)}
				eventFooter={eventFooter}
			/>
			<FooterTable clickButtonFooter={clickButtonFooter} />
		</>
	);
}

export default App;
