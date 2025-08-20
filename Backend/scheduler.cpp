
#include <iostream>
#include <fstream>

#include <vector>
#include <algorithm>
#include "json.hpp"

using namespace std;
using json = nlohmann::json;

struct Process {
    int pid, arrival, burst, start = 0, completion = 0, turnaround = 0, waiting = 0, remaining = 0;
};

bool sortByArrival(Process a, Process b) {
    return a.arrival < b.arrival;
}

vector<pair<int, int>> ganttChart; // (pid, duration)

void fcfs(vector<Process>& processes) {
    sort(processes.begin(), processes.end(), sortByArrival);
    int time = 1;
    for (auto& p : processes) {
        if (time < p.arrival) time = p.arrival;
        p.start = time;
        p.completion = p.start + p.burst;
        p.turnaround = p.completion - p.arrival;
        p.waiting = p.start - p.arrival;
        time = p.completion;

        ganttChart.push_back({p.pid, p.burst});
    }
}

void sjf(vector<Process>& processes) {
    sort(processes.begin(), processes.end(), sortByArrival);
    int n = processes.size(), completed = 0, time = 1;
    vector<bool> is_done(n, false);

    while (completed < n) {
        int idx = -1, min_burst = 1e9;
        for (int i = 0; i < n; ++i) {
            if (!is_done[i] && processes[i].arrival <= time && processes[i].burst < min_burst) {
                min_burst = processes[i].burst;
                idx = i;
            }
        }

        if (idx == -1) {
            time++;
        } else {
            Process& p = processes[idx];
            p.start = time;
            p.completion = time + p.burst;
            p.turnaround = p.completion - p.arrival;
            p.waiting = p.start - p.arrival;
            time = p.completion;
            is_done[idx] = true;
            completed++;

            ganttChart.push_back({p.pid, p.burst});
        }
    }
}

void rr(vector<Process>& processes, int quantum) {
    sort(processes.begin(), processes.end(), sortByArrival);
    int n = processes.size(), time = 1, completed = 0;
    for (auto& p : processes) p.remaining = p.burst;

    vector<int> q;
    vector<bool> in_queue(n, false);
    q.push_back(0);
    in_queue[0] = true;

    while (!q.empty()) {
        int idx = q.front();
        q.erase(q.begin());

        Process& p = processes[idx];
        if (p.remaining == p.burst)
            p.start = max(time, p.arrival);

        int exec_time = min(quantum, p.remaining);
        p.remaining -= exec_time;
        time = max(time, p.start) + exec_time;

        ganttChart.push_back({p.pid, exec_time});

        for (int i = 0; i < n; ++i) {
            if (!in_queue[i] && processes[i].arrival <= time && processes[i].remaining > 0) {
                q.push_back(i);
                in_queue[i] = true;
            }
        }

        if (p.remaining > 0) {
            q.push_back(idx);
        } else {
            p.completion = time;
            p.turnaround = p.completion - p.arrival;
            p.waiting = p.turnaround - p.burst;
            completed++;
        }
    }
}

int main() {
    ifstream inFile("output/input.json");
    if (!inFile) {
        cerr << "Error: Could not open input file 'output/input.json'. Make sure the file exists." << endl;
        return 1;
    }

    json input;
    inFile >> input;

    vector<Process> processes;
    int pid = 1;
    for (auto& p : input["processes"]) {
        processes.push_back({pid++, p["arrival"], p["burst"]});
    }

    string algo = input["algorithm"];
    int quantum = input.value("quantum", 2);
    ganttChart.clear();

    if (algo == "FCFS") fcfs(processes);
    else if (algo == "SJF") sjf(processes);
    else if (algo == "RR") rr(processes, quantum);
    else {
        cerr << "Error: Unsupported algorithm." << endl;
        return 1;
    }

    json output;

    // Result Table
    for (const auto& p : processes) {
        output["results"].push_back({
            {"pid", p.pid},
            {"arrival", p.arrival},
            {"burst", p.burst},
            {"start", p.start},
            {"completion", p.completion},
            {"turnaround", p.turnaround},
            {"waiting", p.waiting}
        });
    }

    // Gantt Chart
    json gantt;
    int currentTime = 1;
    for (const auto& g : ganttChart) {
        gantt.push_back({
            {"pid", g.first},
            {"start", currentTime},
            {"duration", g.second},
            {"end", currentTime + g.second}
        });
        currentTime += g.second;
    }
    output["gantt"] = gantt;

    ofstream outFile("output/result.json");
    outFile << output.dump(4);
    return 0;
}
