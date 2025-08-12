import styled from "styled-components";

export const Container = styled.div`
  max-width: 36rem; /* ~max-w-xl */
  margin: 0 auto;
  padding: 1.5rem; /* p-6 */
`;

export const Logo = styled.img`
  width: 12rem; /* w-48 */
  display: block;
  margin: 0 auto 1.5rem; /* m-auto mb-6 */
`;

export const Title = styled.h2`
  font-size: 1.875rem; /* ~text-3xl */
  line-height: 2.25rem;
  font-weight: 700; /* font-bold */
  margin-bottom: 1.5rem; /* mb-6 */
  text-align: center; /* text-center */
  color: ${({ theme }) => theme.colors.primary};
`;

export const Form = styled.form`
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.75rem; /* rounded-xl */
  box-shadow: ${({ theme }) => theme.shadows.large};
  padding: 1.5rem; /* p-6 */
  display: flex;
  flex-direction: column;
  gap: 1rem; /* gap-4 */
`;

export const TextInput = styled.input`
  padding: 0.5rem 0.75rem; /* px-3 py-2 */
  border-radius: 0.375rem; /* rounded */
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600; /* font-semibold */
  min-width: 0;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primaryShade};
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 0.5rem; /* gap-2 */
  flex-direction: column; /* flex-col */

  @media (min-width: 640px) {
    flex-direction: row; /* sm:flex-row */
  }
`;

export const FieldGroup = styled.div`
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const Label = styled.label`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700; /* font-bold */
  margin-bottom: 0.25rem; /* mb-1 */
`;

export const ErrorAlert = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.colorfulBorder};
  border-radius: 0.5rem; /* rounded */
  padding: 0.5rem; /* p-2 */
  text-align: center;
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 0.5rem 1rem; /* px-4 py-2 */
  border-radius: 0.5rem; /* rounded */
  font-weight: 700; /* font-bold */
  transition: background ${({ theme }) => theme.transitions.default},
    color ${({ theme }) => theme.transitions.default},
    opacity ${({ theme }) => theme.transitions.default};
  color: ${({ theme }) => theme.colors.secondary};
  background: ${({ theme }) => theme.colors.primary};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryShade};
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textLight};
    cursor: not-allowed;
  }
`;

export const InfoText = styled.div`
  margin-top: 2.5rem; /* mt-10 */
  text-align: center; /* text-center */
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.875rem; /* text-sm */
  font-weight: 600; /* font-semibold */
  width: 100%;
  margin-left: auto;
  margin-right: auto; /* w-100 m-auto */

  p + p {
    margin-top: 0.25rem;
  }
`;
