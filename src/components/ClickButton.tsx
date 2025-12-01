import React from "react";

type ClickButtonState = {
  className: string;
  label: string;
};

// Объект state описывает внутреннее состояние компонента. 
// Состояние определяется внутри компонента и доступно только из компонента. 
// В отличие от props значения в state можно изменять.

export default class ClickButton extends React.Component<{}, ClickButtonState> {
  // Инициализация state через поле класса (без constructor)
  state: ClickButtonState = {
    className: "off",
    label: "Выключено",
  };

  // Стрелочный метод — контекст this сохраняется автоматически
  press = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log(e);

    this.setState((prevState) => ({
      className: prevState.className === "off" ? "on" : "off",
      label: prevState.label === "Выключено" ? "Включено" : "Выключено",
    }));
  };

  render() {
    console.log("render");

    return (
      <button onClick={this.press} className={this.state.className}>
        {this.state.label}
      </button>
    );
  }
}
