(function(){
'use strict';
class KpiDataService{
constructor($q,CreditCardApiFactory,TransactionApiFactory,KpiModel){
this.$q=$q;
this.CreditCardApiFactory=CreditCardApiFactory;
this.TransactionApiFactory=TransactionApiFactory;
this.KpiModel=KpiModel;
this.cachedKpi=null;
}
getKpiData(){
var self=this;
var promises={
cards:self.CreditCardApiFactory.getCards(),
transactions:self.TransactionApiFactory.getMonthlyTransactions()
};
return self.$q.all(promises).then(function(results){
var kpi=new self.KpiModel();
var cards=results.cards||[];
var transactions=results.transactions||[];
kpi.totalCreditLimit=cards.reduce(function(sum,c){return sum+(c.creditLimit||0);},0);
kpi.availableCredit=cards.reduce(function(sum,c){return sum+(c.availableCredit||0);},0);
kpi.outstandingAmount=cards.reduce(function(sum,c){return sum+(c.outstandingBalance||0);},0);
kpi.monthlySpend=transactions.reduce(function(sum,t){return sum+(t.amount||0);},0);
kpi.lastUpdated=new Date();
self.cachedKpi=kpi;
return kpi;
});
}
getCachedKpi(){
return this.cachedKpi;
}
}
KpiDataService.$inject=['$q','CreditCardApiFactory','TransactionApiFactory','KpiModel'];
angular.module('creditCardApp').service('KpiDataService',KpiDataService);
})();