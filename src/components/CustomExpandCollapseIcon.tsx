import { memo } from "react";
import { type ExpandIconProps } from "../types/treeView.types";

// Loads FontAwesome from the first icon package that is installed.
// Each require needs a literal path and its own try block: Metro treats a missing
// module as optional only in that form.
function loadFontAwesomeIcon() {
    try {
        return require("@expo/vector-icons/FontAwesome").default;
    } catch (e) {
        try {
            return require("react-native-vector-icons/FontAwesome").default;
        } catch (error) {
            try {
                return require("@react-native-vector-icons/fontawesome").default;
            } catch (scopedPackageError) {
                console.error(
                    "No FontAwesome icon library found. Please install either @expo/vector-icons, @react-native-vector-icons/fontawesome or react-native-vector-icons"
                );
                return null;
            }
        }
    }
}

// Load the FontAwesomeIcon component
const FontAwesomeIcon = loadFontAwesomeIcon();

export const CustomExpandCollapseIcon = memo(
    _CustomExpandCollapseIcon
);

function _CustomExpandCollapseIcon(props: ExpandIconProps) {
    const { isExpanded } = props;

    // If FontAwesomeIcon is not available, render a fallback or null
    if (!FontAwesomeIcon) {
        console.warn("FontAwesomeIcon is not available");
        return null;
    }

    return (
        <FontAwesomeIcon
            name={
                isExpanded
                    ? "caret-down"
                    : "caret-right"
            }
            size={20}
            color="black"
        />
    );
}