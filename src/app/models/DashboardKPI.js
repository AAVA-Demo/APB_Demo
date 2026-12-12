(function(){
'use strict';
angular.module('creditCardApp').factory('DashboardKPI',[function(){
function DashboardKPI(data){
this.monthlySpend=data.monthlySpend||0;
this.totalCreditLimit=data.totalCreditLimit||0;
this.availableCredit=data.availableCredit||0;
this.outstandingAmount=data.outstandingAmount||0;
this.lastUpdated=data.lastUpdated||new Date();
this.cardCount=data.cardCount||0;
}
return DashboardKPI;
}]);
})();