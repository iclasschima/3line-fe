"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Download,
  DownloadCloud,
  Users as UsersIcon,
  Mail,
} from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

interface Role {
  id: string;
  name: string;
  lastActive: string;
  isActive: boolean;
}

interface UserRole {
  id: string;
  name: string;
  type: "DEFAULT" | "CUSTOM" | "SYSTEM-CUSTOM";
  dateCreated: string;
  status: "Active" | "Inactive";
  roleUsers: number;
}

const roles: Role[] = [
  { id: "1", name: "Superadmin", lastActive: "06/2023", isActive: true },
  { id: "2", name: "Developeradmin", lastActive: "01/2023", isActive: false },
  { id: "3", name: "Supportadmin", lastActive: "10/2022", isActive: false },
];

const userRoles: UserRole[] = [
  {
    id: "1",
    name: "Superadmin",
    type: "DEFAULT",
    dateCreated: "Jan 1, 2023",
    status: "Active",
    roleUsers: 5,
  },
  {
    id: "2",
    name: "Merchantadmin",
    type: "DEFAULT",
    dateCreated: "Feb 1, 2023",
    status: "Active",
    roleUsers: 4,
  },
  {
    id: "3",
    name: "Supportadmin",
    type: "DEFAULT",
    dateCreated: "Feb 1, 2023",
    status: "Active",
    roleUsers: 3,
  },
  {
    id: "4",
    name: "Sales personnel",
    type: "CUSTOM",
    dateCreated: "Mar 1, 2023",
    status: "Active",
    roleUsers: 3,
  },
  {
    id: "5",
    name: "Deputy sales personnel",
    type: "CUSTOM",
    dateCreated: "Apr 1, 2023",
    status: "Inactive",
    roleUsers: 3,
  },
  {
    id: "6",
    name: "Developeradmin",
    type: "SYSTEM-CUSTOM",
    dateCreated: "May 1, 2023",
    status: "Active",
    roleUsers: 3,
  },
  {
    id: "7",
    name: "Developer-basic",
    type: "SYSTEM-CUSTOM",
    dateCreated: "Jun 1, 2023",
    status: "Active",
    roleUsers: 3,
  },
];

export default function UserRoles() {
  const [emailOption, setEmailOption] = useState("alternative");
  const [alternativeEmail, setAlternativeEmail] = useState(
    "billing@untitledui.com"
  );
  const [activeRole, setActiveRole] = useState("1");

  const getStatusBadge = (status: string) => {
    if (status === "Active") {
      return (
        <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded">
          <Check className="h-3 w-3" />
          Active
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-700 text-xs font-medium px-2 py-1 rounded">
        In Active
      </span>
    );
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "DEFAULT":
        return "bg-blue-100 text-blue-700";
      case "CUSTOM":
        return "bg-purple-100 text-purple-700";
      case "SYSTEM-CUSTOM":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          User Roles
        </h2>
        <p className="text-sm text-gray-600">
          Update your roles details and information.
        </p>
      </div>

      {/* Connected email section */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 border-t border-b border-gray-200 pt-8 pb-8">
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            Connected email
          </h3>
          <p className="text-sm text-gray-600">Select role account</p>
        </div>
        <RadioGroup
          value={emailOption}
          onValueChange={setEmailOption}
          className="space-y-3"
        >
          <div className="flex space-x-2">
            <RadioGroupItem value="my-account" id="my-account" />
            <div className="flex flex-col">
              <label
                htmlFor="my-account"
                className="text-sm text-gray-700 cursor-pointer flex-1 "
              >
                My account email
              </label>
              <span className="text-sm text-gray-500">
                olivia@untitledui.com
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="alternative" id="alternative" />
              <label
                htmlFor="alternative"
                className="text-sm text-gray-700 cursor-pointer"
              >
                An alternative email
              </label>
            </div>
            <div className="relative ml-6">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                value={alternativeEmail}
                onChange={(e) => setAlternativeEmail(e.target.value)}
                className="w-56 pl-10"
                disabled={emailOption !== "alternative"}
              />
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* Active Role section */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-gray-200 pb-8">
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            Active Role
          </h3>
          <p className="text-sm text-gray-600">
            Select active role available to the user.
          </p>
        </div>
        <div className="space-y-3 flex-1">
          {roles.map((role) => (
            <Card
              key={role.id}
              className={`cursor-pointer transition-all ${
                activeRole === role.id
                  ? "bg-primary/5 border-2 border-primary"
                  : "bg-white border border-gray-200"
              }`}
              onClick={() => setActiveRole(role.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      activeRole === role.id ? "bg-primary/10" : "bg-gray-100"
                    }`}
                  >
                    <UsersIcon
                      className={`h-5 w-5 ${
                        activeRole === role.id
                          ? "text-primary"
                          : "text-gray-400"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-medium mb-1 ${
                        activeRole === role.id
                          ? "text-primary"
                          : "text-gray-900"
                      }`}
                    >
                      {role.name}
                    </h3>
                    <p
                      className={`text-xs mb-3 ${
                        activeRole === role.id
                          ? "text-primary"
                          : "text-gray-500"
                      }`}
                    >
                      Last active {role.lastActive}
                    </p>
                    <div className="flex items-center gap-4">
                      <a href="#" className="text-xs hover:underline">
                        Set as default
                      </a>
                      <a
                        href="#"
                        className="text-xs text-primary hover:underline"
                      >
                        Edit
                      </a>
                    </div>
                  </div>
                  {activeRole === role.id ? (
                    <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  ) : (
                    <div className="h-6 w-6 rounded-full border-2 border-gray-300 flex-shrink-0" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          <a
            href="#"
            className="text-sm text-gray-900 hover:underline inline-flex items-center gap-1"
          >
            <span>+</span> Add role to user
          </a>
        </div>
      </div>

      {/* User Roles Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">User Roles</h3>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download all
          </Button>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4">
                  <Checkbox />
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Type
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Date created
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Role users
                </th>
                <th className="text-right py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {userRoles.map((role) => (
                <tr
                  key={role.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4">
                    <Checkbox />
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {role.name}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${getTypeBadgeColor(
                        role.type
                      )}`}
                    >
                      {role.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {role.dateCreated}
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(role.status)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center -space-x-2">
                      {Array.from({ length: Math.min(role.roleUsers, 3) }).map(
                        (_, i) => {
                          const imageSrc =
                            i % 2 === 0
                              ? "/profile-pic.png"
                              : "/new-features-image.png";
                          return (
                            <div
                              key={i}
                              className="relative h-8 w-8 rounded-full border-2 border-white overflow-hidden bg-gray-100"
                            >
                              <Image
                                src={imageSrc}
                                alt={`User ${i + 1}`}
                                fill
                                className="object-cover"
                                sizes="32px"
                              />
                            </div>
                          );
                        }
                      )}
                      {role.roleUsers > 3 && (
                        <div className="h-8 w-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                          +{role.roleUsers - 3}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <DownloadCloud className="h-4 w-4 text-gray-500" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Table */}
        <div className="lg:hidden">
          <div className="border-b border-gray-200 pb-3 mb-1">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <Checkbox />
                <span className="text-sm font-medium text-gray-700">Name</span>
              </div>
              <span className="text-sm font-medium text-gray-700">
                Date Created
              </span>
            </div>
          </div>
          <div className="space-y-0">
            {userRoles.map((role) => (
              <div
                key={role.id}
                className="flex items-center justify-between py-4 px-2 border-b border-gray-200"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Checkbox />
                  <span className="text-sm text-gray-900">{role.name}</span>
                </div>
                <span className="text-sm text-gray-600">
                  {role.dateCreated}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
