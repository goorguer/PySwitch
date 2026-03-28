# Data Mapping Documentation

This document describes how the CSV columns are mapped to the internal data model used by the application (WES OF Manager).

## Core Fields Mapping

| Internal Field | CSV Column(s) | Description |
| :--- | :--- | :--- |
| `id` | `Sales Order Number` + `Sales Order Line` | Unique identifier constructed from SO Number and Line. |
| `soNumber` | `Sales Order Number` | The Sales Order Number. |
| `soLine` | `Sales Order Line` | The line number of the Sales Order. |
| `orderNumber` | `Order Number` | The Manufacturing Order Number (OF). |
| `sequence` | `Sequence` | Production sequence number. |
| `clientName` | `Trading Customer Name` | The name of the trading customer (e.g., Wittur Entity). |
| `clientCode` | `Trading Customer Code` | The code of the trading customer. |
| `tradeName` | `Customer Name` <br> `Bill-to Name` <br> `Invoice Account Name` <br> `Sell-to Customer Name` | The end customer name. Checked in this order of precedence. |
| `tradeCode` | `Customer Code` <br> `Customer No.` <br> `Bill-to Customer No.` <br> `Invoice Account` <br> `Sell-to Customer No.` | The end customer code. Checked in this order of precedence. |
| `projectRef` | `Project Reference` | Customer's project reference. |
| `installationRef` | `Installation Reference` | Customer's installation reference. |
| `customerOrder` | `Customer Order` | Customer's order number. |
| `item` | `Item` | The item code (Material). |
| `productionProcedure` | `Production Procedure` | The production procedure code (e.g., HYL, ALF). |
| `description` | `Description` | Description of the item. |
| `reqDate` | `Start Date` | The requested/start date. |
| `status` | `Status` | **Changed**: Now maps to `Status` column (previously `SalesOrderStatus`). Provides granular status like 'Creado', 'Emitido'. |
| `qty` | `Requested Quantity` | The quantity ordered. |
| `variant` | `Variant` | The product variant. Defaults to 'Standard'. |
| `executionBy` | `Execution by Engineer` | Engineer responsible for execution. |
| `validationBy` | `Validation by Engineer` | Engineer responsible for validation. |

## Dynamic Feature Mapping

Columns starting with `002` or `1FF` are treated as dynamic technical features.

- **Feature Code**: Extracted from the first part of the column name (e.g., `00200005` from `00200005 TIPO DE PUERTA DE PISO`).
- **Feature Label**: Extracted from the rest of the column name.
- **Value**: The value in the column.
- **Description**: If the next column header contains "Description" or "desc", its value is used as the description for the feature.

### Special Feature Handling

Some features are used to construct the `techSummary`:

- `00200005`: Type (Tipo de puerta)
- `00200006`: Direction (Sentido de apertura)
- `00200007`: CO (Paso Libre)
- `00200008`: CH (Altura Libre)

## Search Indexing

A `searchString` is generated for each row to facilitate full-text search. It includes values from:
- SO Number, SO Line, Order Number, Sequence
- Client Name/Code, Trade Name/Code
- Project/Installation References, Customer Order
- Item, Description, **Status**
- Engineers, Variant
- All dynamic features (Code, Label, Value, Description)
