(function(){
'use strict';
angular.module('creditCardManagement')
.factory('CardComparisonFactory',[function(){
return{
calculateMetrics:function(cards){
if(!cards||cards.length===0){
return{totalCards:0,totalCreditLimit:0,totalOutstanding:0,averageUtilization:0};
}
const totalCards=cards.length;
const totalCreditLimit=cards.reduce((sum,card)=>sum+(card.creditLimit||0),0);
const totalOutstanding=cards.reduce((sum,card)=>sum+(card.outstandingBalance||0),0);
const averageUtilization=totalCreditLimit>0?(totalOutstanding/totalCreditLimit)*100:0;
return{totalCards:totalCards,totalCreditLimit:totalCreditLimit,totalOutstanding:totalOutstanding,averageUtilization:averageUtilization};
}
};
}]);
})();