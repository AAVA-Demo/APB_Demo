(function(){
'use strict';
var SPENDING_CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function SpendingData(data){
this.month=data.month;
this.totalSpend=data.totalSpend;
this.categoryBreakdown=data.categoryBreakdown;
}
function CategoryBreakdown(data){
this.category=data.category;
this.amount=data.amount;
this.percentage=data.percentage;
this.transactionCount=data.transactionCount;
}
function Transaction(data){
this.transactionId=data.transactionId;
this.date=data.date;
this.amount=data.amount;
this.category=data.category;
this.merchant=data.merchant;
this.cardId=data.cardId;
}
if(typeof module!=='undefined'&&module.exports){
module.exports={SpendingData:SpendingData,CategoryBreakdown:CategoryBreakdown,Transaction:Transaction,SPENDING_CATEGORIES:SPENDING_CATEGORIES};
}
})();