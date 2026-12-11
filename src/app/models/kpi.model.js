(function(){
'use strict';
class KpiModel{
constructor(){
this.monthlySpend=0;
this.totalCreditLimit=0;
this.availableCredit=0;
this.outstandingAmount=0;
this.lastUpdated=null;
}
}
angular.module('creditCardApp').value('KpiModel',KpiModel);
})();