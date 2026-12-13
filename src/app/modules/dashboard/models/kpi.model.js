(function(){
'use strict';
angular.module('dashboardModule').factory('KpiData',[function(){
class KpiData{
constructor(data){
this.monthlySpend=data.monthlySpend||0;
this.totalCreditLimit=data.totalCreditLimit||0;
this.availableCredit=data.availableCredit||0;
this.outstandingAmount=data.outstandingAmount||0;
this.lastUpdated=data.lastUpdated?new Date(data.lastUpdated):new Date();
}
}
return KpiData;
}]);
angular.module('dashboardModule').factory('DashboardSummary',['KpiData',function(KpiData){
class DashboardSummary{
constructor(data){
this.userId=data.userId||'';
this.totalCards=data.totalCards||0;
this.kpis=new KpiData(data.kpis||{});
this.creditUtilizationPercentage=data.creditUtilizationPercentage||0;
}
}
return DashboardSummary;
}]);
})();