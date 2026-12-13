(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['ApiFactory','$q',function(ApiFactory,$q){
var self=this;
self.getKPIs=function(){
return ApiFactory.get('/creditcards/kpis').then(function(data){
if(!data||!data.cards){return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cards:[]};}
var kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cards:data.cards};
angular.forEach(data.cards,function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.totalLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
return kpis;
},function(error){
return $q.reject(error);
});
};
self.getAllCards=function(){
return ApiFactory.get('/creditcards').then(function(data){
return data.cards||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();