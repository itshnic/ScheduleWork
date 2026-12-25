import { useEffect, useState } from "react";
import TableRowHead from "./Elements/Table-row-head";
import TableRow from "./Elements/Table-row";
import DataWindow from "./Elements/Data-window";
import Button from "./Elements/Button";

const MainTable = props => {
	const { dataArray, countDay, eventFooter } = props;

	const columnNameFopPerson = ["№", "ФИО", "должность", "телефон"];
	const columnNameSummary = ["дней", "часов", "примечания"];
	const [openBlockData, setOpenBlockData] = useState("");
	const [openBlockPeople, setOpenBlockPeople] = useState("");
	const [windowPos, setWindowPos] = useState({ x: 50, y: 100 });
	const [eventBlock, setEventBlock] = useState(null);
	const newWindowPos = (x, y) => {
		setWindowPos({ x: x, y: y });
	};

	const closeBlock = () => {
		setOpenBlockData("");
		setEventBlock(
			eventBlock ? eventBlock.target.classList.remove("_focus") : null,
		);
	};

	const open = (event, flag) => {
		const identifierNew = event.target.offsetTop + event.target.offsetLeft;
		const identifierPrev = eventBlock
			? eventBlock.target.offsetTop + eventBlock.target.offsetLeft
			: "";

		if (!identifierPrev) {
			setEventBlock(event);
			event.target.classList.add("_focus");
			newWindowPos(event.clientX, event.clientY);
			setOpenBlockPeople(flag);
			setOpenBlockData("open");
		} else if (identifierNew != identifierPrev) {
			closeBlock();
			setEventBlock(event);
			setOpenBlockPeople(flag);
			event.target.classList.add("_focus");
			newWindowPos(event.clientX, event.clientY);
			setTimeout(() => {
				setOpenBlockData("open");
			}, 100);
		}
	};

	useEffect(() => {
		if (eventFooter == "Добавить") {
			closeBlock();
			setOpenBlockPeople(true);
			setOpenBlockData("open");
			newWindowPos(50, 100);
		}
	}, [eventFooter]);
	const saveData = event => {
		console.log(event);
	};
	const blockData = () => {
		return (
			<>
				<div className="dataWindow__clock">
					<h4>Иванов Александр Викторович:</h4>
					<input type="number" placeholder="24" />
				</div>
				<ul className="dataWindow__notWork">
					<label>
						<input type="radio" name="sick" />
						Отпуск
					</label>
					<label>
						<input type="radio" name="sick" />
						Больничный
					</label>
					<label>
						<input type="radio" name="sick" />
						Прогул
					</label>
				</ul>
				<textarea rows="2" placeholder="Комментарии" />
				<Button
					name="Сохранить"
					background="#1cf556"
					action={saveData}
				></Button>
			</>
		);
	};
	const blockPeople = () => {
		return (
			<>
				<div className="people__fio">
					<input type="text" placeholder="Фамилия" />
					<input type="text" placeholder="Имя" />
					<input type="text" placeholder="Отчество" />
					<input type="tel" placeholder="+7" />
					<input type="email" placeholder="email" />
					<input
						type="text"
						placeholder="г.Тюмень ул.Александра Митинского 14"
					/>
				</div>
				<div className="people__prof">
					<select name="Должность" id="profession">
						<option value="operator">Оператор</option>
						<option value="admin">Администратор</option>
						<option value="master">Мастер</option>
						<option value="technician">Техник</option>
						<option value="cleaner">Техничка</option>
						<option value="janitor">Дворник</option>
					</select>
					<select name="Бригада" id="gang">
						<option value="1">1 бригада</option>
						<option value="2">2 бригада</option>
						<option value="3">3 бригада</option>
					</select>
				</div>

				<ul className="dataWindow__notWork">
					<label>
						<input
							type="radio"
							name="sick"
							/* checked
							onChange={() => {
								console.log("hello");
							}} */
						/>
						24ч. через 2дн.
					</label>
					<label>
						<input type="radio" name="sick" />
						24ч. через 3дн.
					</label>
					<label>
						<input type="radio" name="sick" />
						24ч. через 5дн.
					</label>
					<label>
						<input type="radio" name="sick" />
						8ч.- 5дн.
					</label>
				</ul>
				<textarea rows="2" placeholder="Комментарии" />
				<div className="people__button">
					{" "}
					<Button
						name="Удалить"
						background="red"
						action={saveData}
						widthButton="48%"
					></Button>
					<Button
						name="Сохранить"
						background="#1cf556"
						action={saveData}
						widthButton="48%"
					></Button>
				</div>
			</>
		);
	};

	return (
		<main>
			<TableRowHead
				columnNameFopPerson={columnNameFopPerson}
				countDay={countDay}
				columnNameSummary={columnNameSummary}
			/>
			{Array.isArray(dataArray) ? (
				dataArray.map((value, index) => (
					<TableRow
						open={open}
						key={value.id + "-" + index}
						person={value}
						countDay={countDay}
						columnNameSummary={columnNameSummary}
						chart={value.chart}
					/>
				))
			) : (
				<div></div>
			)}
			<DataWindow
				openBlock={openBlockData}
				windowPos={windowPos}
				closeBlock={closeBlock}
				eventBlock={eventBlock}
			>
				{openBlockPeople ? blockPeople() : blockData()}
			</DataWindow>
		</main>
	);
};
export default MainTable;
