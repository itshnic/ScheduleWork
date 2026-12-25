import Button from "./Elements/Button";

const FooterTable = props => {
	const { clickButtonFooter } = props;
	return (
		<footer className="footer__table">
			<Button name="Добавить" background="#1cf556" action={clickButtonFooter} />
			<div className="footer__table_box">
				<Button
					name="В EXCEL"
					background="#4f4f4f"
					action={clickButtonFooter}
				/>
				<Button name="Печать" background="#4f4f4f" action={clickButtonFooter} />
				<Button
					name="Отправить скрин"
					background="#4f4f4f"
					action={clickButtonFooter}
				/>
				<Button
					name="СОХРАНИТЬ"
					background="#1cf556"
					action={clickButtonFooter}
				/>
			</div>
		</footer>
	);
};

export default FooterTable;
