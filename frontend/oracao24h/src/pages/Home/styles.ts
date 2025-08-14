import styled from "styled-components";

export const Container = styled.div`
  max-width: 36rem;
  margin: 0 auto;
  padding: 1.5rem;
`;

export const Logo = styled.img`
  width: 12rem;
  display: block;
  margin: 0 auto 1.5rem;
`;

export const Title = styled.h2`
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Form = styled.form`
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.75rem;
  box-shadow: ${({ theme }) => theme.shadows.large};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const TextInput = styled.input`
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  min-width: 0;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primaryShade};
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-direction: column;

  @media (min-width: 640px) {
    flex-direction: row;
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
  font-weight: 700;
  margin-bottom: 0.25rem;
`;

export const ErrorAlert = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.colorfulBorder};
  border-radius: 0.5rem;
  padding: 0.5rem;
  text-align: center;
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 700;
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
  margin-top: 2.5rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.875rem;
  font-weight: 600;
  width: 100%;
  margin-left: auto;
  margin-right: auto;

  p + p {
    margin-top: 0.25rem;
  }
`;