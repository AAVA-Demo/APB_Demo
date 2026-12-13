(function(){
'use strict';
angular.module('creditCardApp').service('kpiIntegrationService',['$http',KpiIntegrationService]);
function KpiIntegrationService($http){
var self=this;
self.notifyTransactionUpdate=function(){
console.log('Transaction update notified to KPI system');
};
}
})();