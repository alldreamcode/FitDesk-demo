-- Q1 (outer join): every client with their number of invoices
-- purpose: shows how much each client has been billed, including clients
-- who have never been invoiced, so the gym can spot inactive clients.
-- presentation notes: the LEFT JOIN keeps every client even when there is
-- no matching invoice, and COUNT(invoices.id) counts 0 for those because
-- it skips NULLs.
select clients.id, clients.full_name, count(invoices.id) as invoice_count
from clients
left join invoices on clients.id = invoices.client_id
group by clients.id, clients.full_name;

-- Q2 (GROUP BY + HAVING): trainers with at least 6 sessions
-- purpose: shows which trainers carry the heaviest session load, to help
-- with scheduling and workload balance.
-- presentation notes: GROUP BY makes one group per trainer and COUNT counts
-- the sessions in each group. HAVING filters the groups after counting.
-- WHERE can't do this because it runs before the groups exist.
select trainer_id, count(id) as session_count
from sessions
group by trainer_id
having count(id) >= 6;

-- Q3 (subquery): invoices above the average invoice total
-- purpose: flags larger-than-usual invoices, which are worth a second look
-- or point to the gym's highest-value sales.
-- presentation notes: the inner query runs first and returns one number,
-- the average total. The outer query then keeps only invoices above it.
select invoice_number, total_amount
from invoices
where total_amount > (
  select avg(total_amount)
  from invoices
);

-- Q4 (set operation): clients with a membership who never enrolled in a program
-- purpose: gives the gym a list of members to market programs to, since
-- they are paying members who haven't joined one yet.
-- presentation notes: EXCEPT takes the first list and removes anything that
-- also appears in the second. Both SELECTs must return the same number and
-- type of columns. It also removes duplicates automatically.
select client_id
from memberships
except
select client_id
from enrollments

-- Q5 (join): invoices past their due date, with the client's name
-- purpose: gives the front desk a list of invoices whose due date has
-- passed and who they belong to, so they know who to follow up with.
-- presentation notes: invoices only stores a client_id, so the JOIN matches
-- each invoice to its row in clients to get the name. CURRENT_DATE is
-- today's date, so the result changes as time passes.
select invoices.due_date, clients.full_name, invoices.total_amount, invoices.invoice_number
from invoices
join clients on invoices.client_id = clients.id
where due_date < CURRENT_DATE
order by invoices.due_date;

-- Q6 (aggregate): total completed payments by payment method
-- purpose: shows how clients actually pay (card, cash, bank transfer) and
-- how much money came in through each, for the gym's bookkeeping.
-- presentation notes: WHERE removes pending payments before grouping, then
-- GROUP BY makes one group per method and SUM adds up the amounts.
-- Contrast with Q2: WHERE filters rows before grouping, HAVING filters
-- groups after.
select payment_method, sum(amount) as total_paid
from payments
where status = 'completed'
group by payment_method;

-- Q7 (uses the view): upcoming sessions
-- purpose: shows the front desk what sessions are coming up, when, and how
-- many people each can hold.
-- presentation notes: v_session_details is a view, which is a saved query
-- that joins sessions with services and trainers. We query it like a table,
-- so this stays short and the join logic lives in one place.

-- select * from v_session_details limit 5;
select service_name, start_time, capacity
from v_session_details
where start_time > NOW()
order by start_time;

-- Q8 (parameter): one client's invoices
-- purpose: lets staff pull up a single client's billing history when the
-- client asks about their account.
-- presentation notes: $1 is a placeholder. The app sends the client id
-- separately from the SQL text, so user input is never pasted into the
-- query. That is what prevents SQL injection.
select clients.full_name, invoices.invoice_number, invoices.due_date, invoices.total_amount
from clients
join invoices on invoices.client_id =  clients.id
where clients.id = 1
order by invoices.due_date desc;