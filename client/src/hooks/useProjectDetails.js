import {useState, useEffect, useCallback, useMemo} from 'react';
import { api } from '../services/ApiService';
import {API_ENDPOINT} from "../constants/endpoints.js";

export const useProjectDetails = (projectId) => {
    const [project, setProject] = useState(null);
    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);
    const [serverError, setServerError] = useState(null);

    const fetchProjectDetails = useCallback(async () => {
        setLoading(true);
        setServerError(null);

        const [projectRes, expensesRes] = await Promise.all([
            api.get(API_ENDPOINT.GET_PROJECT(projectId)),
            api.get(API_ENDPOINT.PROJECT_EXPENSES(projectId))
        ]);

        setLoading(false);

        if (!projectRes.ok) {
            setServerError(projectRes.error.message);
            return;
        }

        if (!expensesRes.ok) {
            setServerError(expensesRes.error.message);
            return;
        }

        setProject(projectRes.data);
        setExpenses(expensesRes.data);
    }, [projectId]);

    useEffect(() => {
        if (projectId) {
            fetchProjectDetails();
        }
    }, [fetchProjectDetails, projectId]);

    const totalExpenses = useMemo(() => {
        if (!expenses || expenses.length === 0) {
            return 0;
        }
        return expenses.reduce((sum, e) => sum + e.amount, 0);
    }, [expenses]);

    const isOverBudget = useMemo(() => {
        if (!project) {
            return false;
        }
        return totalExpenses > project.budget;
    }, [project, totalExpenses]);

    const addExpense = useCallback(async (title, amount) => {
        const payload = { title: title.trim(), amount: parseFloat(amount) };
        const res = await api.post(API_ENDPOINT.PROJECT_EXPENSES(projectId), payload);

        if (!res.ok) {
            alert(res.error.message);
            return;
        }

        await fetchProjectDetails();
    }, [projectId, fetchProjectDetails]);


    const deleteExpense = useCallback(async (expenseId) => {
        const res = await api.delete(API_ENDPOINT.DELETE_EXPENSES(expenseId));

        if (!res.ok) {
           alert(res.error.message);
           return;
        }

        await fetchProjectDetails();
    }, [fetchProjectDetails]);

    return {
        project,
        expenses,
        totalExpenses,
        isOverBudget,
        loading,
        serverError,
        fetchProjectDetails,
        addExpense,
        deleteExpense,
    };
};