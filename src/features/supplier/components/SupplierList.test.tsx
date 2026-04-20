import { screen, waitFor } from "@testing-library/react";
import { SupplierList } from "./SupplierList";
import { renderWithProviders } from "@/__tests__/test-utils";
import { useAuthStore } from "@/stores/auth-store";

jest.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ replace: jest.fn(), push: jest.fn() }),
  usePathname: () => "/supplier",
}));

const ADMIN_USER = { id: 1, email: "admin@example.com", name: "Admin", role: "ADMIN" } as const;
const PLAIN_USER = { id: 2, email: "user@example.com", name: "User", role: "USER" } as const;

afterEach(() => {
  useAuthStore.setState({ user: null });
});

describe("SupplierList", () => {
  it("renders supplier rows fetched from MSW", async () => {
    useAuthStore.setState({ user: ADMIN_USER });
    renderWithProviders(<SupplierList />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("台灣材料有限公司")).toBeInTheDocument();
    });
    expect(screen.getByText("全球零件股份有限公司")).toBeInTheDocument();
    expect(screen.getByText("亞太供應鏈有限公司")).toBeInTheDocument();
  });

  it("ADMIN sees Edit and Delete actions", async () => {
    useAuthStore.setState({ user: ADMIN_USER });
    renderWithProviders(<SupplierList />);

    await waitFor(() => {
      expect(screen.getAllByText("Edit").length).toBeGreaterThan(0);
    });
    expect(screen.getAllByText("Delete").length).toBeGreaterThan(0);
  });

  it("USER does not see Edit or Delete actions", async () => {
    useAuthStore.setState({ user: PLAIN_USER });
    renderWithProviders(<SupplierList />);

    await waitFor(() => {
      expect(screen.getByText("台灣材料有限公司")).toBeInTheDocument();
    });
    expect(screen.queryByText("Edit")).not.toBeInTheDocument();
    expect(screen.queryByText("Delete")).not.toBeInTheDocument();
  });
});
