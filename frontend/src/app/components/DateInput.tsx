import React, { useMemo } from "react";
import DatePicker from "react-datepicker";
import { Controller } from "react-hook-form";
import "react-datepicker/dist/react-datepicker.css";
import Icon from "./Icon";
import { App_Url } from "../utils/static";

interface IDataDatePicker {
  control?: any;
  id?: any;
  labelClassName?: string;
  name?: string;
  rules?: any;
  error?: any;
  label?: string;
  showIcon?: boolean;
  isClearable?: boolean;
  required?: boolean;
  selectsStart?: boolean;
  selectsEnd?: boolean;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
  placeholderClassname?: string;
  monthsShown?: number;
  maxDate?: Date;
  minDate?: Date;
  endDate?: Date;
  startDate?: Date;
  value?: any;
  onChange?: Function;
  onSelect?: Function;
  timezone?: string;
  mainClassName?: string;
  rightshowIcon?: boolean;
  register?: any;
  format?: string;
  showTimeSelect?: boolean;
  showTimeSelectOnly?: boolean;
  timeIntervals?: number;
  schedule?: boolean;
  variant?: string;
  showMonthYearPicker?: boolean;
  readOnly?: any;
  disabled?: any;
  disableFuture?: boolean;
}

const DateInput: React.FC<IDataDatePicker> = (props) => {
  const newVariant =
    `${props?.variant} ${props?.readOnly ? "!bg-[#F0F5FF]" : ""}`?.trim();
  const {
    control,
    name,
    rules,
    error,
    label,
    required,
    selectsStart,
    selectsEnd,
    className,
    inputClassName,
    placeholder,
    monthsShown = 1,
    maxDate,
    minDate,
    endDate,
    startDate,
    showIcon = true,
    isClearable = false,
    timezone = "UTC",
    mainClassName,
    showTimeSelect,
    showTimeSelectOnly,
    timeIntervals,
    format = "hh:mm aa",
    schedule,
    showMonthYearPicker = false,
    readOnly,
    disabled = false,
    disableFuture = false,
  } = props;

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-GB");

  const finalPlaceholder =
    placeholder ;

  const renderInput = (field: any, error : any) => {
    const selectedDate = field?.value ? new Date(field.value) : null;
    return (
      <div
        className={`flex items-center border border-[#D9D9D9] rounded-[7px] bg-white ${mainClassName} 
       ${
         error
           ? "border-red-600"
           : `focus-within:border-primary-100 border-[#D9D9D9]`
       }`}
      >
        {props.rightshowIcon && (
          <label
            htmlFor={`input_time-${name}`}
            className="cursor-pointer rounded-tr-md rounded-br-md"
          >
            <Icon
              attrIcon={App_Url.image.calendar}
              className="!text-[#202F57] !bg-[#202F57]"
            />
          </label>
        )}
        <DatePicker
          placeholderText={finalPlaceholder}
          onChange={(date: Date | Date[] | null) => {
            const selectedDate = Array.isArray(date) ? date[0] : date;
            field?.onChange(selectedDate); // Update form state
            props.onChange?.(selectedDate);
            props.onSelect?.(selectedDate);
          }}
          className={`w-full p-2 focus:ring-0 placeholder:text-[#5F5F63] placeholder:font-arial text-sm focus:outline-none rounded-tl-md rounded-bl-md 2xl:text-2xl-text-size xl:text-xl-text-size ${props.className}`}
          popperClassName="custom-calendar-size"
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          selected={selectedDate}
          autoComplete="off"
          dateFormat={
            schedule ? format : showMonthYearPicker ? "MM/yyyy" : "dd/MM/yyyy"
          }
          showMonthYearPicker={showMonthYearPicker}
          timeFormat="hh:mm aa"
          wrapperClassName="w-full"
          maxDate={
            disableFuture
              ? new Date() 
              : maxDate
                ? new Date(maxDate)
                : undefined
          }
          minDate={minDate ? new Date(minDate) : undefined}
          id={`input_time-${name}`}
          startDate={startDate ? new Date(startDate) : undefined}
          endDate={endDate ? new Date(endDate) : undefined}
          selectsStart={selectsStart}
          selectsEnd={selectsEnd}
          isClearable={isClearable}
          monthsShown={monthsShown}
          showTimeSelect={showTimeSelect}
          showTimeSelectOnly={showTimeSelectOnly}
          timeIntervals={timeIntervals}
          readOnly={readOnly}
          disabled={disabled}
        />
        {showIcon && (
          <label
            htmlFor={`input_time-${name}`}
            className="cursor-pointer p-[7px]  rounded-tr-md rounded-br-md"
          >
            <Icon
              attrIcon={App_Url.image.calendar}
              className="!text-[#202F57] !bg-[#202F57]"
            />
          </label>
        )}
      </div>
    );
  };

  return (
    <div className={`DateInput-selection flex flex-col ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className={`!text-[#000] !mb-[0.6rem] !font-[400] font-arial text-xs 2xl:text-sm 2xl:text-2xl-text-size xl:text-xl-text-size ${props.labelClassName}`}
        >
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}
      {control ? (
        <Controller
          name={name || ""}
          control={control}
          rules={rules}
          render={({ field, fieldState: { error } }) => (
            <div className="w-full">
              {renderInput(field, error)}
              {error && (
                <div className="py-[0.15rem] 2xl:text-2xl-text-size">
                  <div className="flex items-center">
                    <img
                      className="h-[0.5rem]"
                      src={App_Url.image.info}
                      alt=""
                    />
                    <p className="text-xsm mx-1 text-red-600 2xl:text-2xl-text-size">
                      {error?.message}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        />
      ) : (
        <div className="w-full">
          {renderInput(props, error)}
          {error && (
            <div className="py-[0.15rem] 2xl:text-2xl-text-size">
              <div className="flex items-center">
                <img className="h-[0.5rem]" src={App_Url.image.info} alt="" />
                <p className="text-xsm mx-1 text-red-600 2xl:text-2xl-text-size">
                  {error?.message}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DateInput;
