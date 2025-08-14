import styled, { keyframes } from "styled-components";

export const Container = styled.div`
  max-width: 42rem;
  margin: 0 auto;
  padding: 1.5rem;
`;

export const Logo = styled.img`
  width: 12.5rem;
  display: block;
  margin: 0 auto;
`;

export const Title = styled.h2`
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 2rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.125rem;

  p {
    margin: 0.25rem 0;
  }

  .bold {
    font-weight: 700;
  }

  .semibold {
    font-weight: 600;
  }
`;

export const CopyButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.secondary};
  padding: 0.25rem 1rem;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: background ${({ theme }) => theme.transitions.default},
    opacity ${({ theme }) => theme.transitions.default};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem auto;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryShade};
  }

  svg {
    height: 1.25rem;
    width: 1.25rem;
  }
`;

export const SlotsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Slot = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  box-shadow: ${({ theme }) => theme.shadows.small};
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 0.5rem;
`;

export const SlotTime = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
`;

export const ScheduledName = styled.span`
  margin-left: 0.5rem;
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: 700;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 0.75rem;
  padding: 0.25rem 0.75rem;

  @media (min-width: 640px) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }
`;

export const SlotContent = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
`;

export const NameInput = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.primary};
  outline: none;
  transition: box-shadow ${({ theme }) => theme.transitions.default},
    border-color ${({ theme }) => theme.transitions.default};

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primaryShade};
  }

  &:disabled {
    background: #e5e7eb;
    color: ${({ theme }) => theme.colors.textLight};
  }
`;

export const ScheduleButton = styled.button`
  padding: 0.25rem 1rem;
  border-radius: 0.5rem;
  font-weight: 600;
  transition: background ${({ theme }) => theme.transitions.default},
    color ${({ theme }) => theme.transitions.default},
    opacity ${({ theme }) => theme.transitions.default};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.secondary};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryShade};
  }

  &:disabled {
    background: #d1d5db;
    color: ${({ theme }) => theme.colors.textLight};
    cursor: not-allowed;
  }
`;

const spin = keyframes`
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
`;

export const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 16rem;
`;

export const Spinner = styled.div`
  animation: ${spin} 1s linear infinite;
  border-radius: 9999px;
  height: 3rem;
  width: 3rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
  border-top: 2px solid transparent;
  border-left: 2px solid transparent;
  border-right: 2px solid transparent;
`;

export const LoadingText = styled.span`
  margin-left: 1rem;
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.primary};
`;


export const ErrorContainer = styled.div`
  text-align: center;
  padding: 2.5rem;
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.colorfulBorder};
  border-radius: 0.75rem;
`;

export const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.125rem;
  font-weight: 600;
`;

export const BackButton = styled.button`
  margin-top: 1.5rem;
  padding: 0.5rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 700;
  transition: background ${({ theme }) => theme.transitions.default},
    color ${({ theme }) => theme.transitions.default};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.secondary};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryShade};
  }
`;

export const AmenButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  margin-left: auto;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryShade};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const AmenCount = styled.span`
  font-size: 14px;
`;