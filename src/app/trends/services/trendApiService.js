(function(){
'use strict';
angular.module('creditCard.trends').service('TrendApiService',['HistoricalDataService',function(HistoricalDataService){
var self=this;
self.getHistoricalTransactions=function(userId,dateRange){
return HistoricalDataService.getHistoricalTransactions(userId,dateRange);
};
}]);
})();