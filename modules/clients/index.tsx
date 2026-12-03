"use client";

import { useMemo, useState } from "react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { customers } from "./schema";

export default function ClientsModule() {
  const [search, setSearch] = useState("");
  const visibleCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return customers.filter((customer) =>
      [customer.name, customer.company, customer.email].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search]);

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Customers" searchPlaceholder="Search customers..." />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">WORKSPACE DIRECTORY</p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Customers</h1>
            <p className="mt-1.5 text-xs text-muted-foreground">People who have contacted your support team.</p>
          </div>
        </section>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5">Customer</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Conversations</TableHead>
                  <TableHead className="pr-5">Last active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleCustomers.map((customer) => (
                  <TableRow key={customer.email}>
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9"><AvatarFallback>{customer.initials}</AvatarFallback></Avatar>
                        <span className="font-medium text-slate-800">{customer.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{customer.company}</TableCell>
                    <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                    <TableCell>{customer.conversations}</TableCell>
                    <TableCell className="pr-5 text-muted-foreground">{customer.lastActive}</TableCell>
                  </TableRow>
                ))}
                {visibleCustomers.length === 0 && (
                  <TableRow><TableCell colSpan={5} className="h-28 text-center text-muted-foreground">No customers match “{search}”.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
