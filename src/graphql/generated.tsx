import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
};

export type BusinessInfoInput = {
  businessAddress: Scalars['String']['input'];
  businessEmail: Scalars['String']['input'];
  businessName: Scalars['String']['input'];
  businessNumber?: InputMaybe<Scalars['String']['input']>;
  businessPhone: Scalars['String']['input'];
  dateOfIncorporation?: InputMaybe<Scalars['DateTime']['input']>;
  dateOfSale?: InputMaybe<Scalars['DateTime']['input']>;
  directors?: InputMaybe<Array<DirectorInput>>;
  gstNumber?: InputMaybe<Scalars['String']['input']>;
  shareholders?: InputMaybe<Array<ShareholderInput>>;
};

export type CraContact = {
  __typename?: 'CRAContact';
  email: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phone?: Maybe<Scalars['String']['output']>;
};

export type CraContactInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type CraInfoInput = {
  craContacts: Array<CraContactInput>;
};

export type Contact = {
  __typename?: 'Contact';
  email?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  phone?: Maybe<Scalars['String']['output']>;
};

export type ContactInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export type DebtInfoInput = {
  nonTaxDebts?: InputMaybe<Array<NonTaxDebtInput>>;
  taxDebts?: InputMaybe<Array<TaxDebtInput>>;
};

export type Director = {
  __typename?: 'Director';
  firstName: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
};

export type DirectorInput = {
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
};

export type DocumentInput = {
  name: DocumentName;
  url: Scalars['String']['input'];
};

/** Names of valid document types */
export enum DocumentName {
  ArticlesOfIncorporation = 'ARTICLES_OF_INCORPORATION',
  MinuteBook = 'MINUTE_BOOK',
  NonTaxDebt = 'NON_TAX_DEBT',
  TaxDebt = 'TAX_DEBT',
  ValidLicense = 'VALID_LICENSE',
  ValidPassportShareholder = 'VALID_PASSPORT_SHAREHOLDER'
}

export type Intake = {
  __typename?: 'Intake';
  _id: Scalars['ID']['output'];
  address?: Maybe<Scalars['String']['output']>;
  businessAddress?: Maybe<Scalars['String']['output']>;
  businessCompleted: Scalars['Boolean']['output'];
  businessEmail?: Maybe<Scalars['String']['output']>;
  businessName?: Maybe<Scalars['String']['output']>;
  businessNumber?: Maybe<Scalars['String']['output']>;
  businessPhone?: Maybe<Scalars['String']['output']>;
  craCompleted: Scalars['Boolean']['output'];
  craContacts: Array<CraContact>;
  currentStep: IntakeStep;
  dateOfIncorporation?: Maybe<Scalars['DateTime']['output']>;
  dateOfSale?: Maybe<Scalars['DateTime']['output']>;
  debtCompleted: Scalars['Boolean']['output'];
  directors: Array<Director>;
  documents: Array<IntakeDocument>;
  email?: Maybe<Scalars['String']['output']>;
  gstNumber?: Maybe<Scalars['String']['output']>;
  legalName?: Maybe<Scalars['String']['output']>;
  nonTaxDebts: Array<NonTaxDebt>;
  ownershipCompleted: Scalars['Boolean']['output'];
  personalCompleted: Scalars['Boolean']['output'];
  phone?: Maybe<Scalars['String']['output']>;
  shareholders: Array<Shareholder>;
  sin?: Maybe<Scalars['String']['output']>;
  taxDebts: Array<TaxDebt>;
  user: Scalars['ID']['output'];
  witnessAddress?: Maybe<Scalars['String']['output']>;
  witnessCompleted: Scalars['Boolean']['output'];
  witnessEmail?: Maybe<Scalars['String']['output']>;
  witnessName?: Maybe<Scalars['String']['output']>;
  witnessPhone?: Maybe<Scalars['String']['output']>;
};

export type IntakeDocument = {
  __typename?: 'IntakeDocument';
  name: DocumentName;
  url: Scalars['String']['output'];
};

/** Current step of the intake process */
export enum IntakeStep {
  Business = 'BUSINESS',
  Cra = 'CRA',
  Debt = 'DEBT',
  Ownership = 'OWNERSHIP',
  Personal = 'PERSONAL',
  Witness = 'WITNESS'
}

export type Mutation = {
  __typename?: 'Mutation';
  login: UserDto;
  register: User;
  updateBusinessInfo: Intake;
  updateCRAInfo: Intake;
  updateDebtInfo: Intake;
  updateOwnershipInfo: Intake;
  updatePersonalInfo: Intake;
  updateWitnessInfo: Intake;
  uploadDocument: Intake;
};


export type MutationLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationRegisterArgs = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationUpdateBusinessInfoArgs = {
  input: BusinessInfoInput;
};


export type MutationUpdateCraInfoArgs = {
  input: CraInfoInput;
};


export type MutationUpdateDebtInfoArgs = {
  input: DebtInfoInput;
};


export type MutationUpdateOwnershipInfoArgs = {
  input: OwnershipInfoInput;
};


export type MutationUpdatePersonalInfoArgs = {
  input: PersonalInfoInput;
};


export type MutationUpdateWitnessInfoArgs = {
  input: WitnessInfoInput;
};


export type MutationUploadDocumentArgs = {
  input: DocumentInput;
};

export type NonTaxDebt = {
  __typename?: 'NonTaxDebt';
  _id: Scalars['ID']['output'];
  amountOwed: Scalars['Float']['output'];
  contacts: Array<Contact>;
  creditorAddress: Scalars['String']['output'];
  creditorName: Scalars['String']['output'];
  description: Scalars['String']['output'];
  documents: Array<IntakeDocument>;
};

export type NonTaxDebtInput = {
  amountOwed: Scalars['Float']['input'];
  contacts?: InputMaybe<Array<ContactInput>>;
  creditorAddress: Scalars['String']['input'];
  creditorName: Scalars['String']['input'];
  description: Scalars['String']['input'];
  documents?: Array<DocumentInput>;
};

export type OwnershipInfoInput = {
  dateOfIncorporation?: InputMaybe<Scalars['DateTime']['input']>;
  dateOfSale?: InputMaybe<Scalars['DateTime']['input']>;
  directors: Array<DirectorInput>;
  shareholders: Array<ShareholderInput>;
};

export type PersonalInfoInput = {
  address: Scalars['String']['input'];
  email: Scalars['String']['input'];
  legalName: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  sin: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  getMyIntake?: Maybe<Intake>;
};

export type Shareholder = {
  __typename?: 'Shareholder';
  documents: Array<IntakeDocument>;
  firstName: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  shares: Scalars['Float']['output'];
};

export type ShareholderInput = {
  documents?: Array<DocumentInput>;
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  shares: Scalars['Float']['input'];
};

export type TaxDebt = {
  __typename?: 'TaxDebt';
  accountNumber?: Maybe<Scalars['String']['output']>;
  amountOwed?: Maybe<Scalars['Float']['output']>;
  documents: Array<IntakeDocument>;
  type: Scalars['String']['output'];
};

export type TaxDebtInput = {
  accountNumber?: InputMaybe<Scalars['String']['input']>;
  amountOwed?: InputMaybe<Scalars['Float']['input']>;
  documents?: Array<DocumentInput>;
  type: Scalars['String']['input'];
};

export type User = {
  __typename?: 'User';
  _id: Scalars['ID']['output'];
  email: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type UserDto = {
  __typename?: 'UserDto';
  accessToken: Scalars['String']['output'];
  user: UserModel;
};

export type UserModel = {
  __typename?: 'UserModel';
  _id: Scalars['ID']['output'];
  email: Scalars['String']['output'];
  name: Scalars['String']['output'];
  permissions: Array<Scalars['String']['output']>;
  role: Scalars['String']['output'];
};

export type WitnessInfoInput = {
  witnessAddress: Scalars['String']['input'];
  witnessEmail: Scalars['String']['input'];
  witnessName: Scalars['String']['input'];
  witnessPhone: Scalars['String']['input'];
};

export type IntakeFieldsFragment = { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> };

export type GetMyIntakeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMyIntakeQuery = { __typename?: 'Query', getMyIntake?: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } | null };

export type UpdatePersonalInfoMutationVariables = Exact<{
  input: PersonalInfoInput;
}>;


export type UpdatePersonalInfoMutation = { __typename?: 'Mutation', updatePersonalInfo: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export type UpdateBusinessInfoMutationVariables = Exact<{
  input: BusinessInfoInput;
}>;


export type UpdateBusinessInfoMutation = { __typename?: 'Mutation', updateBusinessInfo: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export type UpdateOwnershipInfoMutationVariables = Exact<{
  input: OwnershipInfoInput;
}>;


export type UpdateOwnershipInfoMutation = { __typename?: 'Mutation', updateOwnershipInfo: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export type UpdateWitnessInfoMutationVariables = Exact<{
  input: WitnessInfoInput;
}>;


export type UpdateWitnessInfoMutation = { __typename?: 'Mutation', updateWitnessInfo: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export type UpdateDebtInfoMutationVariables = Exact<{
  input: DebtInfoInput;
}>;


export type UpdateDebtInfoMutation = { __typename?: 'Mutation', updateDebtInfo: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export type UpdateCraInfoMutationVariables = Exact<{
  input: CraInfoInput;
}>;


export type UpdateCraInfoMutation = { __typename?: 'Mutation', updateCRAInfo: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export type UploadDocumentMutationVariables = Exact<{
  input: DocumentInput;
}>;


export type UploadDocumentMutation = { __typename?: 'Mutation', uploadDocument: { __typename?: 'Intake', _id: string, currentStep: IntakeStep, personalCompleted: boolean, businessCompleted: boolean, ownershipCompleted: boolean, witnessCompleted: boolean, debtCompleted: boolean, craCompleted: boolean, legalName?: string | null, address?: string | null, phone?: string | null, sin?: string | null, email?: string | null, businessName?: string | null, businessAddress?: string | null, businessPhone?: string | null, businessEmail?: string | null, businessNumber?: string | null, gstNumber?: string | null, dateOfIncorporation?: any | null, dateOfSale?: any | null, witnessName?: string | null, witnessAddress?: string | null, witnessPhone?: string | null, witnessEmail?: string | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }>, nonTaxDebts: Array<{ __typename?: 'NonTaxDebt', creditorName: string, creditorAddress: string, amountOwed: number, description: string, contacts: Array<{ __typename?: 'Contact', email?: string | null, name: string, phone?: string | null }>, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, taxDebts: Array<{ __typename?: 'TaxDebt', type: string, accountNumber?: string | null, amountOwed?: number | null, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, shareholders: Array<{ __typename?: 'Shareholder', firstName: string, lastName: string, shares: number, documents: Array<{ __typename?: 'IntakeDocument', name: DocumentName, url: string }> }>, directors: Array<{ __typename?: 'Director', firstName: string, lastName: string }>, craContacts: Array<{ __typename?: 'CRAContact', name: string, email: string, phone?: string | null }> } };

export const IntakeFieldsFragmentDoc = gql`
    fragment IntakeFields on Intake {
  _id
  currentStep
  personalCompleted
  businessCompleted
  ownershipCompleted
  witnessCompleted
  debtCompleted
  craCompleted
  legalName
  address
  phone
  sin
  email
  businessName
  businessAddress
  businessPhone
  businessEmail
  businessNumber
  gstNumber
  dateOfIncorporation
  dateOfSale
  witnessName
  witnessAddress
  witnessPhone
  witnessEmail
  documents {
    name
    url
  }
  nonTaxDebts {
    creditorName
    creditorAddress
    contacts {
      email
      name
      phone
    }
    amountOwed
    description
    documents {
      name
      url
    }
  }
  taxDebts {
    type
    accountNumber
    amountOwed
    documents {
      name
      url
    }
  }
  shareholders {
    firstName
    lastName
    shares
    documents {
      name
      url
    }
  }
  directors {
    firstName
    lastName
  }
  craContacts {
    name
    email
    phone
  }
}
    `;
export const GetMyIntakeDocument = gql`
    query GetMyIntake {
  getMyIntake {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;

/**
 * __useGetMyIntakeQuery__
 *
 * To run a query within a React component, call `useGetMyIntakeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyIntakeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyIntakeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetMyIntakeQuery(baseOptions?: Apollo.QueryHookOptions<GetMyIntakeQuery, GetMyIntakeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyIntakeQuery, GetMyIntakeQueryVariables>(GetMyIntakeDocument, options);
      }
export function useGetMyIntakeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyIntakeQuery, GetMyIntakeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyIntakeQuery, GetMyIntakeQueryVariables>(GetMyIntakeDocument, options);
        }
export function useGetMyIntakeSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyIntakeQuery, GetMyIntakeQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyIntakeQuery, GetMyIntakeQueryVariables>(GetMyIntakeDocument, options);
        }
export type GetMyIntakeQueryHookResult = ReturnType<typeof useGetMyIntakeQuery>;
export type GetMyIntakeLazyQueryHookResult = ReturnType<typeof useGetMyIntakeLazyQuery>;
export type GetMyIntakeSuspenseQueryHookResult = ReturnType<typeof useGetMyIntakeSuspenseQuery>;
export type GetMyIntakeQueryResult = Apollo.QueryResult<GetMyIntakeQuery, GetMyIntakeQueryVariables>;
export const UpdatePersonalInfoDocument = gql`
    mutation UpdatePersonalInfo($input: PersonalInfoInput!) {
  updatePersonalInfo(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UpdatePersonalInfoMutationFn = Apollo.MutationFunction<UpdatePersonalInfoMutation, UpdatePersonalInfoMutationVariables>;

/**
 * __useUpdatePersonalInfoMutation__
 *
 * To run a mutation, you first call `useUpdatePersonalInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePersonalInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePersonalInfoMutation, { data, loading, error }] = useUpdatePersonalInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatePersonalInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdatePersonalInfoMutation, UpdatePersonalInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatePersonalInfoMutation, UpdatePersonalInfoMutationVariables>(UpdatePersonalInfoDocument, options);
      }
export type UpdatePersonalInfoMutationHookResult = ReturnType<typeof useUpdatePersonalInfoMutation>;
export type UpdatePersonalInfoMutationResult = Apollo.MutationResult<UpdatePersonalInfoMutation>;
export type UpdatePersonalInfoMutationOptions = Apollo.BaseMutationOptions<UpdatePersonalInfoMutation, UpdatePersonalInfoMutationVariables>;
export const UpdateBusinessInfoDocument = gql`
    mutation UpdateBusinessInfo($input: BusinessInfoInput!) {
  updateBusinessInfo(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UpdateBusinessInfoMutationFn = Apollo.MutationFunction<UpdateBusinessInfoMutation, UpdateBusinessInfoMutationVariables>;

/**
 * __useUpdateBusinessInfoMutation__
 *
 * To run a mutation, you first call `useUpdateBusinessInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateBusinessInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateBusinessInfoMutation, { data, loading, error }] = useUpdateBusinessInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateBusinessInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateBusinessInfoMutation, UpdateBusinessInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateBusinessInfoMutation, UpdateBusinessInfoMutationVariables>(UpdateBusinessInfoDocument, options);
      }
export type UpdateBusinessInfoMutationHookResult = ReturnType<typeof useUpdateBusinessInfoMutation>;
export type UpdateBusinessInfoMutationResult = Apollo.MutationResult<UpdateBusinessInfoMutation>;
export type UpdateBusinessInfoMutationOptions = Apollo.BaseMutationOptions<UpdateBusinessInfoMutation, UpdateBusinessInfoMutationVariables>;
export const UpdateOwnershipInfoDocument = gql`
    mutation UpdateOwnershipInfo($input: OwnershipInfoInput!) {
  updateOwnershipInfo(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UpdateOwnershipInfoMutationFn = Apollo.MutationFunction<UpdateOwnershipInfoMutation, UpdateOwnershipInfoMutationVariables>;

/**
 * __useUpdateOwnershipInfoMutation__
 *
 * To run a mutation, you first call `useUpdateOwnershipInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateOwnershipInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateOwnershipInfoMutation, { data, loading, error }] = useUpdateOwnershipInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateOwnershipInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateOwnershipInfoMutation, UpdateOwnershipInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateOwnershipInfoMutation, UpdateOwnershipInfoMutationVariables>(UpdateOwnershipInfoDocument, options);
      }
export type UpdateOwnershipInfoMutationHookResult = ReturnType<typeof useUpdateOwnershipInfoMutation>;
export type UpdateOwnershipInfoMutationResult = Apollo.MutationResult<UpdateOwnershipInfoMutation>;
export type UpdateOwnershipInfoMutationOptions = Apollo.BaseMutationOptions<UpdateOwnershipInfoMutation, UpdateOwnershipInfoMutationVariables>;
export const UpdateWitnessInfoDocument = gql`
    mutation UpdateWitnessInfo($input: WitnessInfoInput!) {
  updateWitnessInfo(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UpdateWitnessInfoMutationFn = Apollo.MutationFunction<UpdateWitnessInfoMutation, UpdateWitnessInfoMutationVariables>;

/**
 * __useUpdateWitnessInfoMutation__
 *
 * To run a mutation, you first call `useUpdateWitnessInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateWitnessInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateWitnessInfoMutation, { data, loading, error }] = useUpdateWitnessInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateWitnessInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateWitnessInfoMutation, UpdateWitnessInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateWitnessInfoMutation, UpdateWitnessInfoMutationVariables>(UpdateWitnessInfoDocument, options);
      }
export type UpdateWitnessInfoMutationHookResult = ReturnType<typeof useUpdateWitnessInfoMutation>;
export type UpdateWitnessInfoMutationResult = Apollo.MutationResult<UpdateWitnessInfoMutation>;
export type UpdateWitnessInfoMutationOptions = Apollo.BaseMutationOptions<UpdateWitnessInfoMutation, UpdateWitnessInfoMutationVariables>;
export const UpdateDebtInfoDocument = gql`
    mutation UpdateDebtInfo($input: DebtInfoInput!) {
  updateDebtInfo(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UpdateDebtInfoMutationFn = Apollo.MutationFunction<UpdateDebtInfoMutation, UpdateDebtInfoMutationVariables>;

/**
 * __useUpdateDebtInfoMutation__
 *
 * To run a mutation, you first call `useUpdateDebtInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateDebtInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateDebtInfoMutation, { data, loading, error }] = useUpdateDebtInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateDebtInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateDebtInfoMutation, UpdateDebtInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateDebtInfoMutation, UpdateDebtInfoMutationVariables>(UpdateDebtInfoDocument, options);
      }
export type UpdateDebtInfoMutationHookResult = ReturnType<typeof useUpdateDebtInfoMutation>;
export type UpdateDebtInfoMutationResult = Apollo.MutationResult<UpdateDebtInfoMutation>;
export type UpdateDebtInfoMutationOptions = Apollo.BaseMutationOptions<UpdateDebtInfoMutation, UpdateDebtInfoMutationVariables>;
export const UpdateCraInfoDocument = gql`
    mutation UpdateCRAInfo($input: CRAInfoInput!) {
  updateCRAInfo(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UpdateCraInfoMutationFn = Apollo.MutationFunction<UpdateCraInfoMutation, UpdateCraInfoMutationVariables>;

/**
 * __useUpdateCraInfoMutation__
 *
 * To run a mutation, you first call `useUpdateCraInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCraInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCraInfoMutation, { data, loading, error }] = useUpdateCraInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateCraInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCraInfoMutation, UpdateCraInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateCraInfoMutation, UpdateCraInfoMutationVariables>(UpdateCraInfoDocument, options);
      }
export type UpdateCraInfoMutationHookResult = ReturnType<typeof useUpdateCraInfoMutation>;
export type UpdateCraInfoMutationResult = Apollo.MutationResult<UpdateCraInfoMutation>;
export type UpdateCraInfoMutationOptions = Apollo.BaseMutationOptions<UpdateCraInfoMutation, UpdateCraInfoMutationVariables>;
export const UploadDocumentDocument = gql`
    mutation UploadDocument($input: DocumentInput!) {
  uploadDocument(input: $input) {
    ...IntakeFields
  }
}
    ${IntakeFieldsFragmentDoc}`;
export type UploadDocumentMutationFn = Apollo.MutationFunction<UploadDocumentMutation, UploadDocumentMutationVariables>;

/**
 * __useUploadDocumentMutation__
 *
 * To run a mutation, you first call `useUploadDocumentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUploadDocumentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [uploadDocumentMutation, { data, loading, error }] = useUploadDocumentMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUploadDocumentMutation(baseOptions?: Apollo.MutationHookOptions<UploadDocumentMutation, UploadDocumentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UploadDocumentMutation, UploadDocumentMutationVariables>(UploadDocumentDocument, options);
      }
export type UploadDocumentMutationHookResult = ReturnType<typeof useUploadDocumentMutation>;
export type UploadDocumentMutationResult = Apollo.MutationResult<UploadDocumentMutation>;
export type UploadDocumentMutationOptions = Apollo.BaseMutationOptions<UploadDocumentMutation, UploadDocumentMutationVariables>;