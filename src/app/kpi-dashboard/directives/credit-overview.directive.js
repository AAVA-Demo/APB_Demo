(function(){
'use strict';
angular.module('kpiDashboard').directive('creditOverview',function(){
return{
restrict:'E',
scope:{kpis:'='},
template:'<div class="kpi-card"><h3>Credit Overview</h3><p>Total Limit: {{kpis.totalCreditLimit | currency}}</p><p>Available: {{kpis.availableCredit | currency}}</p><p>Utilization: {{kpis.utilizationPercentage | number:1}}%</p></div>'
};
});
})();