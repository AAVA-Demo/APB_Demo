(function(){
'use strict';
angular.module('dashboardModule',['ngResource']).factory('DashboardService',['$http','$q','AuthService',function($http,$q,AuthService){
var apiBase='https://api.example.com';
function getKPIs(){
var cardSummary=$http.get(apiBase+'/api/users/me/cards/summary',{headers:{'Authorization':'Bearer '+AuthService.getToken()}});
var txnSummary=$http.get(apiBase+'/api/users/me/transactions/summary',{headers:{'Authorization':'Bearer '+AuthService.getToken()}});
return $q.all([cardSummary,txnSummary]).then(function(results){
var cards=results[0].data;
var txns=results[1].data;
var totalLimit=0,availCredit=0,outstanding=0;
cards.forEach(function(c){
totalLimit+=c.creditLimit;
availCredit+=c.availableCredit;
outstanding+=c.outstandingAmount;
});
return{
monthlySpend:txns.monthlySpend||0,
totalCreditLimit:totalLimit,
availableCredit:availCredit,
outstandingAmount:outstanding,
cardCount:cards.length
};
});}
return{getKPIs:getKPIs};
}]);
})();