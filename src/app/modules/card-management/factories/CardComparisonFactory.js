(function(){
'use strict';
angular.module('creditCardApp')
.factory('CardComparisonFactory',[function(){
function compare(cards){
const totalLimit=cards.reduce((sum,c)=>sum+c.creditLimit,0);
const totalOutstanding=cards.reduce((sum,c)=>sum+c.outstandingBalance,0);
const avgUtilization=totalLimit>0?((totalOutstanding/totalLimit)*100).toFixed(2):0;
return{cards:cards,comparisonMetrics:{totalLimit:totalLimit,totalOutstanding:totalOutstanding,avgUtilization:avgUtilization}};
}
return{compare:compare};
}]);
})();