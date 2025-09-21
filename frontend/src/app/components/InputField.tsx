import React, { useRef, useState } from "react";
import { Controller } from "react-hook-form";
import { LuEye, LuEyeOff, LuSearch } from "react-icons/lu";
import { App_Url } from "../utils/static";

type InputFieldTypes = {
  label?: any;
  value?: any;
  type?: string;
  name?: string | React.ReactNode;
  innerRender?: React.ReactNode;
  placeholder?: string;
  inputClassName?: string;
  controlClassName?: string;
  className?: string;
  labelClassName?: string
  labelName?: boolean;
  useFor?: "textarea" | "search" | "editor";
  tagPage?: "Purchase Order Email" | "Sale Order Email" | "Invoice Email" | "Inquiry Email" | any;
  textEditorOption?: { isToolbar: boolean }
  control?: any;
  control_name?: string;
  register?: any;
  error?: any;
  id?: any;
  key?: any;
  rows?: number;
  required?: boolean;
  onEnterClick?: Function;
  onKeyDown?: Function;
  onBlur?: Function;
  onFocus?: Function;
  onClickRightLabel?: Function;
  onChange?: Function;
  onEmojiSelect?: Function;
  disabled?: boolean;
  readOnly?: boolean;
  leftLabel?: any;
  rightLabel?: any;
  rules?: any;
  autoComplete?: string;
  chatInputClassName?: string;
  showEmojiPickerButton?: boolean;
  maxLength?: number;
  domainLink?: string;
};

const InputField = (prop: InputFieldTypes) => {
  // const [Focus, setFocus] = useState(false);
  const { type = 'text' } = prop
  const [Password, setPassword] = useState(false);
  const [readOnly, setReadonly] = useState(true);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const callOnFocus = (e: any) => {
    e.preventDefault();
    if (!prop?.readOnly) {
      setReadonly(false);
    };
    if (prop?.onFocus) {
      prop?.onFocus(e);
    }
  };
  const callOnBlur = (e: any) => {
    if (!prop?.readOnly) {
      setReadonly(true);
    }
    if (prop?.onBlur) {
      prop?.onBlur(e);
    }
  };
  const onClickRightLabel = () => {
    if (prop?.onClickRightLabel) {
      prop?.onClickRightLabel()
    }
  }
  const renderInput = (field: any) => {
    const onChange = (e: any) => {
      if (prop?.control) {
        field.onChange(e.target.value);
      } else if (field?.onChange) {
        field.onChange(e);
      }
      if (prop?.onChange) {
        prop?.onChange({
          name: e.target.name || prop?.name || field?.name,
          value: e.target.value,
        });
      }
    }


    const emojiPickerRef = useRef(null);



    return (
      <>
        <div
          className={`
          flex relative items-center border justify-center overflow-hidden ${prop.inputClassName}
          ${prop.error ? "border-red-600" : `focus-within:border-primary-100 border-[#D9D9D9]`}
          ${prop?.rightLabel && "right_icon"}  ${prop.disabled && "input-disabled"}
        `}
          onClick={callOnFocus}
          onTouchStart={callOnFocus}
        >
          {prop.useFor === "search" && (
            <span className="w-[40px] h-[30px] flex items-center justify-center pl-[7px] pr-[7px]">
              <LuSearch className="h-full text-[#77808D] transform text-[20px]" />
            </span>
          )}
          <input
            // onKeyDown={prop.onEnterClick && prop.onEnterClick}
            onKeyDown={(e) => {
              prop?.onKeyDown?.(e);
              if (e.key === "Enter") {
                prop?.onEnterClick?.(e);
              }
            }}
            placeholder={
              prop.placeholder
                ? prop.placeholder
                : typeof prop.name == "string"
                  ? `Enter ${prop.name.charAt(0).toLowerCase() + prop.name.slice(1)}`
                  : ""
            }
            autoComplete={prop?.autoComplete}
            type={prop.type === "password" ? !Password ? "password" : "text" : type}
            id={prop.id}

            className={`focus:outline-none placeholder:font-[400] font-arial w-full placeholder:!flex placeholder:!items-center  px-3 py-2 pb-[0.6rem] placeholder:text-sm placeholder:text-[#5F5F63] text-sm h-full ${prop.useFor === "search" ? "max-w-[calc(100%-30px)] " : ""} ${prop.useFor === "search" ? prop.controlClassName : prop.inputClassName}`}
            {...field}
            onChange={onChange}
            onFocus={callOnFocus}
            onBlur={callOnBlur}
            readOnly={prop?.readOnly || readOnly}
            disabled={prop.disabled}
            // value={field?.value || prop?.value}
            value={field?.value !== undefined ? field?.value : prop?.value}
          // value={field?.value || prop?.value || ""}
          />
          {prop.showEmojiPickerButton && (
            <button
              title="Add Emoji"
              type="button"
              className="absolute right-10 top-1/2 transform -translate-y-1/2 text-xl"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              😊
            </button>
          )}
          {prop?.rightLabel && (
            <span className="right-label cursor-pointer" onClick={onClickRightLabel}>
              {prop?.rightLabel}
            </span>
          )}
          {prop?.domainLink && (
            <span className="right-label bg-blue-100  mr-[2px] rounded-md">
              {prop?.domainLink}
            </span>
          )}
          {prop.type === "password" &&
            (Password ? (
              <LuEye
                className="cursor-pointer h-full mr-2"
                onClick={() => setPassword(!Password)}
              />
            ) : (
              <LuEyeOff
                className="cursor-pointer h-full mr-2"
                onClick={() => setPassword(!Password)}
              />

            ))}
        </div>
      </>
    )
  }

  const ErrorInfo = ({ error }: { error?: any }) => {
    const imageLoad = () => {
      return (
        <img className="h-[0.5rem]" src={App_Url.image.info} alt="" />
      )
    }
    if (!error) {
      return (
        <React.Fragment></React.Fragment>
      )
    }
    return (
      <div className="min-h-4 py-[0.15rem]">
        <div className="flex items-center">
          {imageLoad()}
          <p className="text-xs mx-1 text-red-600 text-left">
            {error?.message || error}
          </p>
        </div>
      </div>
    )
  }
  const renderInputGroup = (field: any) => {
    return renderInput(field);
  }

  return (
    <div className={`input-form-group ${prop.className}`}>
      {(!prop?.labelName && (prop.name || prop?.label)) && (
        <p className={`text-[#000] mb-[0.6rem] text-xs !font-arial 2xl:text-md 3xl:text-lg ${prop.labelClassName} whitespace-nowrap`}>
          {prop?.label}
          {prop.required && <span className="text-red-600"> *</span>}
        </p>
      )}
      {prop.control && prop.control_name ? (
        <Controller
          name={prop.control_name}
          control={prop.control}
          rules={prop?.rules}
          render={({ field, fieldState }) => (
            <>
              {renderInputGroup(field)}
              {ErrorInfo({ error: prop.error })}
            </>
          )}
        />
      ) : (
        <>
          {renderInputGroup(prop.register)}
          {ErrorInfo({ error: prop.error })}
        </>
      )}
      {/* {renderInputGroup(prop)} */}
      {/* {/* {ErrorInfo error=({pr:.error} /> })} */}
    </div>
  );
};

export default InputField;