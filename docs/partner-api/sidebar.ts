import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "Partner API",
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: "category",
          label: "Organizations",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/create-organization",
              label: "Create a new organization",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/get-organizations",
              label: "List organizations",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/patch-organization",
              label: "Partially update existing organization",
              className: "api-method patch",
            },
            {
              type: "doc",
              id: "partner-api/get-organization-by-id",
              label: "Get organization details",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/delete-organization",
              label: "Delete an organization",
              className: "api-method delete",
            },
          ],
        },
        {
          type: "category",
          label: "Billing - Subscriptions & Pricing",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/list-plans",
              label: "List plans",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/list-subscriptions",
              label: "List subscriptions for an organization",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/bulk-list-subscriptions",
              label: "List subscriptions for multiple organizations",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/cancel-subscription",
              label: "Cancel a subscription",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/renew-subscription",
              label: "Renew the subscription",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/update-subscription-auto-renew",
              label: "Enable or disable automatic renewal",
              className: "api-method patch",
            },
            {
              type: "doc",
              id: "partner-api/assign-subscription",
              label: "Assign a subscription (partner-admin flow)",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/update-subscription-price",
              label: "Upgrade/downgrade plan",
              className: "api-method post",
            },
          ],
        },
        {
          type: "category",
          label: "Billing - Billing Information",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/get-get-billing-info",
              label: "Get billing information for an organization",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/upsert-billing-info",
              label: "Create or update billing information",
              className: "api-method post",
            },
          ],
        },
        {
          type: "category",
          label: "Billing - Invoices",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/list-invoices",
              label: "List invoices for an organization",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/get-invoice",
              label: "Get invoice details",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/get-invoice-pdf-url",
              label: "Get invoice PDF URL",
              className: "api-method get",
            },
          ],
        },
        {
          type: "category",
          label: "Billing - Payment Methods",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/list-payment-sources",
              label: "List payment sources for an organization",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/add-payment-source",
              label: "Add a payment source",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/remove-payment-source",
              label: "Remove a payment source",
              className: "api-method delete",
            },
          ],
        },
        {
          type: "category",
          label: "Organizations - Users",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/list-organization-users",
              label: "List users of an organization",
              className: "api-method get",
            },
          ],
        },
        {
          type: "category",
          label: "Partner - Profile",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/get-current-partner",
              label: "Get the current partner",
              className: "api-method get",
            },
          ],
        },
        {
          type: "category",
          label: "Users",
          link: {
            type: "doc",
            id: "partner-api/easydmarc-partner-api",
          },
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "partner-api/invite",
              label: "Invite user",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/create",
              label: "Create user",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/get-user",
              label: "Get User",
              className: "api-method get",
            },
            {
              type: "doc",
              id: "partner-api/post-revoke-organization-access",
              label: "Revoke org access",
              className: "api-method post",
            },
            {
              type: "doc",
              id: "partner-api/patch-change-personal-info",
              label: "Update User Info",
              className: "api-method patch",
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
