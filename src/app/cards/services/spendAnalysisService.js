(function(){
'use strict';
angular.module('creditCardApp').service('spendAnalysisService',['$q','apiService',function($q,apiService){
this.getCardSpend=function(cardId){
return apiService.get('/cards/'+cardId+'/spend').then(function(data){
return data;
}).catch(function(){
const mockData={
c1:{cardId:'c1',monthlySpend:8500,totalTransactions:42,lastTransactionDate:new Date('2026-12-10'),utilizationPercentage:30},
c2:{cardId:'c2',monthlySpend:5200,totalTransactions:28,lastTransactionDate:new Date('2026-12-11'),utilizationPercentage:33.33},
c3:{cardId:'c3',monthlySpend:1200,totalTransactions:8,lastTransactionDate:new Date('2026-11-20'),utilizationPercentage:75}
};
return mockData[cardId]||{};
});
};
}]);
})();