import type { ComponentType } from "react";

import Colors from "../pages/design/content/components/atoms/colors.tsx";
import Usage from "../pages/design/content/docs/usage.tsx";
import Introduction from "../pages/design/content/docs/introduction.tsx";

import ButtonsPage from "../pages/design/content/components/atoms/buttons.tsx";
import TypographyPage from "../pages/design/content/components/atoms/typography.tsx";
import ButtonsIconPage from "../pages/design/content/components/atoms/buttonIcon.tsx";
import InputsPage from "../pages/design/content/components/atoms/inputs.tsx";
import TextareaPage from "../pages/design/content/components/atoms/textarea.tsx";
import FileUploadPage from "../pages/design/content/components/atoms/fileUpload.tsx";
import DatePickerPage from "../pages/design/content/components/atoms/datePicker.tsx";
import SliderPage from "../pages/design/content/components/atoms/slider.tsx";
import TabsPage from "../pages/design/content/components/atoms/tabs.tsx";
import AccordionPage from "../pages/design/content/components/atoms/accordion.tsx";
import TooltipPage from "../pages/design/content/components/atoms/tooltip.tsx";
import PopoverPage from "../pages/design/content/components/atoms/popover.tsx";
import BreadcrumbsPage from "../pages/design/content/components/atoms/breadcrumbs.tsx";
import PaginationPage from "../pages/design/content/components/atoms/pagination.tsx";
import StepperPage from "../pages/design/content/components/atoms/stepper.tsx";
import BadgesPage from "../pages/design/content/components/atoms/badges.tsx";
import AlertsPage from "../pages/design/content/components/atoms/alerts.tsx";
import CardsPage from "../pages/design/content/components/atoms/cards.tsx";
import AvatarPage from "../pages/design/content/components/atoms/avatar.tsx";
import TagPage from "../pages/design/content/components/atoms/tag.tsx";
import ListPage from "../pages/design/content/components/atoms/list.tsx";
import StatCardPage from "../pages/design/content/components/atoms/statCard.tsx";
import TimelinePage from "../pages/design/content/components/atoms/timeline.tsx";
import CalendarPage from "../pages/design/content/components/atoms/calendar.tsx";
import ChartsPage from "../pages/design/content/components/atoms/charts.tsx";
import SpinnersPage from "../pages/design/content/components/atoms/spinners.tsx";
import ModalsPage from "../pages/design/content/components/atoms/modals.tsx";
import ToastsPage from "../pages/design/content/components/atoms/toasts.tsx";
import RadiosPage from "../pages/design/content/components/atoms/radios.tsx";
import CheckboxesPage from "../pages/design/content/components/atoms/checkboxes.tsx";
import TogglesPage from "../pages/design/content/components/atoms/toggles.tsx";
import ProgressPage from "../pages/design/content/components/atoms/progress.tsx";
import SearchPage from "../pages/design/content/components/atoms/search.tsx";
import NavbarPage from "../pages/design/content/components/layouts/navbar.tsx";
import DataTablePage from "../pages/design/content/components/organisms/dataTable.tsx";
import FormPage from "../pages/design/content/components/organisms/form.tsx";

type SystemRoute =
    | {
          index: true;
          component: ComponentType;
      }
    | {
          path: string;
          component: ComponentType;
      };

export const systemRouteConstants: SystemRoute[] = [
    { index: true, component: Introduction },
    { path: "usage", component: Usage },
    { path: "buttons", component: ButtonsPage },
    { path: "colors", component: Colors },
    { path: "typography", component: TypographyPage },
    { path: "button-icon", component: ButtonsIconPage },
    { path: "inputs", component: InputsPage },
    { path: "textarea", component: TextareaPage },
    { path: "file-upload", component: FileUploadPage },
    { path: "date-picker", component: DatePickerPage },
    { path: "slider", component: SliderPage },
    { path: "tabs", component: TabsPage },
    { path: "accordion", component: AccordionPage },
    { path: "tooltip", component: TooltipPage },
    { path: "popover", component: PopoverPage },
    { path: "breadcrumbs", component: BreadcrumbsPage },
    { path: "pagination", component: PaginationPage },
    { path: "stepper", component: StepperPage },
    { path: "badges", component: BadgesPage },
    { path: "alerts", component: AlertsPage },
    { path: "cards", component: CardsPage },
    { path: "avatar", component: AvatarPage },
    { path: "tag", component: TagPage },
    { path: "list", component: ListPage },
    { path: "stat-card", component: StatCardPage },
    { path: "timeline", component: TimelinePage },
    { path: "calendar", component: CalendarPage },
    { path: "charts", component: ChartsPage },
    { path: "data-table", component: DataTablePage },
    { path: "form", component: FormPage },
    { path: "spinners", component: SpinnersPage },
    { path: "modals", component: ModalsPage },
    { path: "toasts", component: ToastsPage },
    { path: "radios", component: RadiosPage },
    { path: "checkboxes", component: CheckboxesPage },
    { path: "toggles", component: TogglesPage },
    { path: "progress", component: ProgressPage },
    { path: "search", component: SearchPage },
    { path: "navbar", component: NavbarPage }
];
