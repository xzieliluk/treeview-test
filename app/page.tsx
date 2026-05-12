import Image from "next/image";
import styles from "./page.module.css";
import { TreeView } from "@fortum/elemental-ui";

export default function Home() {
  const treeViewItems = [
    {
      name: "Apartments",
      value: "apartments",
      items: [
        {
          name: "Małopanewska St 18a",
          value: "malopanewska-st-18a",
          items: [
            {
              name: "1-10",
              value: "1-10",
              items: [
                {
                  name: "Apartment 1",
                  value: "apartment-1",
                },
                {
                  name: "Apartment 2",
                  value: "apartment-2",
                },
                {
                  name: "Apartment 3",
                  value: "apartment-3",
                },
                {
                  name: "Apartment 4",
                  value: "apartment-4",
                },
                {
                  name: "Apartment 5",
                  value: "apartment-5",
                },
                {
                  name: "Apartment 6",
                  value: "apartment-6",
                },
                {
                  name: "Apartment 7",
                  value: "apartment-7",
                },
                {
                  name: "Apartment 8",
                  value: "apartment-8",
                },
                {
                  name: "Apartment 9",
                  value: "apartment-9",
                },
                {
                  name: "Apartment 10",
                  value: "apartment-10",
                },
              ],
            },
            {
              name: "11-20",
              value: "11-20",
              items: [
                {
                  name: "Apartment 11",
                  value: "apartment-11",
                },
                {
                  name: "Apartment 12",
                  value: "apartment-12",
                },
                {
                  name: "Apartment 13",
                  value: "apartment-13",
                },
                {
                  name: "Apartment 14",
                  value: "apartment-14",
                },
                {
                  name: "Apartment 15",
                  value: "apartment-15",
                },
                {
                  name: "Apartment 16",
                  value: "apartment-16",
                },
                {
                  name: "Apartment 17",
                  value: "apartment-17",
                },
                {
                  name: "Apartment 18",
                  value: "apartment-18",
                },
                {
                  name: "Apartment 19",
                  value: "apartment-19",
                },
                {
                  name: "Apartment 20",
                  value: "apartment-20",
                },
              ],
            },
            {
              name: "21-30",
              value: "21-30",
            },
          ],
        },
      ],
    },
    {
      name: "Commercial units",
      value: "commercial-units",
      items: [],
    },
    {
      name: "Common areas",
      value: "common-areas",
      items: [],
    },
  ];

  return (
    <TreeView
      items={treeViewItems}
      header="Małopanewska St 18a - 18c, 54-212 Wrocław"
    />
  );
}
