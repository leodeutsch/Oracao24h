import styled, { keyframes } from "styled-components";

export const Container = styled.div`
  max-width: 42rem; /* ~max-w-2xl */
  margin: 0 auto;
  padding: 1.5rem; /* p-6 */
`;

export const Logo = styled.img`
  width: 12.5rem; /* ~w-50 (aprox 200px) */
  display: block;
  margin: 0 auto; /* m-auto */
`;

export const Title = styled.h2`
  font-size: 1.875rem; /* text-3xl */
  line-height: 2.25rem;
  font-weight: 700; /* font-bold */
  margin-bottom: 1.5rem; /* mb-6 */
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 2rem; /* mb-8 */
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.125rem; /* text-lg */

  p {
    margin: 0.25rem 0;
  }

  .bold {
    font-weight: 700; /* font-bold */
  }

  .semibold {
    font-weight: 600; /* font-semibold */
  }
`;

export const CopyButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.secondary};
  padding: 0.25rem 1rem; /* py-1 px-4 */
  border-radius: 0.75rem; /* rounded-xl */
  font-weight: 600; /* font-semibold */
  transition: background ${({ theme }) => theme.transitions.default},
    opacity ${({ theme }) => theme.transitions.default};
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  margin: 1rem auto; /* my-4 + center */
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryShade};
  }

  svg {
    height: 1.25rem; /* h-5 */
    width: 1.25rem; /* w-5 */
  }
`;

export const SlotsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem; /* space-y-2 */
`;

export const Slot = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem; /* gap-2 */
  padding: 0.75rem; /* p-3 */
  border-radius: 0.5rem; /* rounded-lg */
  box-shadow: ${({ theme }) => theme.shadows.small};
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 0.5rem; /* mb-2 */
`;

export const SlotTime = styled.span`
  font-weight: 600; /* font-semibold */
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
`;

export const ScheduledName = styled.span`
  margin-left: 0.5rem; /* ml-2 */
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: 700; /* font-bold */
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 0.75rem; /* rounded-xl */
  padding: 0.25rem 0.75rem; /* p-1 px-3 */

  @media (min-width: 640px) {
    padding-left: 1.25rem; /* sm:px-5 */
    padding-right: 1.25rem;
  }
`;

export const SlotContent = styled.div`
  display: flex;
  gap: 0.5rem; /* gap-2 */
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
`;

export const NameInput = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  padding: 0.25rem 0.75rem; /* py-1 px-3 */
  border-radius: 0.375rem; /* rounded */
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
  padding: 0.25rem 1rem; /* py-1 px-4 */
  border-radius: 0.5rem; /* rounded */
  font-weight: 600; /* font-semibold */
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
    background: #d1d5db; /* gray-300 */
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
  height: 16rem; /* h-64 */
`;

export const Spinner = styled.div`
  animation: ${spin} 1s linear infinite; /* animate-spin */
  border-radius: 9999px; /* rounded-full */
  height: 3rem; /* h-12 */
  width: 3rem; /* w-12 */
  border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
  border-top: 2px solid transparent;
  border-left: 2px solid transparent;
  border-right: 2px solid transparent;
`;

export const LoadingText = styled.span`
  margin-left: 1rem; /* ml-4 */
  font-size: 1.125rem; /* text-lg */
  color: ${({ theme }) => theme.colors.primary};
`;
