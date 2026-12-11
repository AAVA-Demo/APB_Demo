(function(){
'use strict';
class Transaction{
constructor(){
this.transactionId='';
this.cardId='';
this.amount=0;
this.category='';
this.merchantName='';
this.transactionDate=null;
this.description='';
}
}
class MonthlyTrend{
constructor(){
this.month='';
this.totalSpend=0;
}
}
angular.module('creditCardApp').value('Transaction',Transaction).value('MonthlyTrend',MonthlyTrend);
})();