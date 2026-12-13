(function(){
'use strict';
angular.module('creditCard.dashboard').service('KPIService',['DashboardAPIFactory','$q',function(DashboardAPIFactory,$q){
var self=this;
self.fetchKPIs=fetchKPIs;
function fetchKPIs(){
return DashboardAPIFactory.getDashboardData().then(function(response){
var rawData=response.data;
return transformToKPIMetrics(rawData);
});
}
function transformToKPIMetrics(data){
return[{label:'Monthly Spend',value:data.monthlySpend,formattedValue:'$'+formatNumber(data.monthlySpend),trend:'neutral',icon:'glyphicon-credit-card'},{label:'Total Credit Limit',value:data.totalCreditLimit,formattedValue:'$'+formatNumber(data.totalCreditLimit),trend:'neutral',icon:'glyphicon-piggy-bank'},{label:'Available Credit',value:data.availableCredit,formattedValue:'$'+formatNumber(data.availableCredit),trend:'up',icon:'glyphicon-ok-circle'},{label:'Outstanding Amount',value:data.outstandingAmount,formattedValue:'$'+formatNumber(data.outstandingAmount),trend:'down',icon:'glyphicon-exclamation-sign'}];
}
function formatNumber(num){
return num.toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
}
}]);
})();