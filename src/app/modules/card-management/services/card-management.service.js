(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['$q','CardDataService','EncryptionService','UserProfileService','TransactionService',function($q,CardDataService,EncryptionService,UserProfileService,TransactionService){
var cardCache=new Map();
var CACHE_TTL=300000;
this.getUserCards=function(){
return UserProfileService.getProfile().then(function(profile){
var cardIds=profile.cardIds||[];
return CardDataService.getCardsByIds(cardIds);
}).then(function(cards){
return cards.map(function(card){
card.cardNumber=EncryptionService.maskCardNumber(card.cardNumber);
cardCache.set(card.cardId,{data:card,timestamp:Date.now()});
return card;
});
});
};
this.getCardDetails=function(cardId){
var cached=cardCache.get(cardId);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve({card:cached.data,spendSummary:{}});
}
var promises={
card:CardDataService.getCardById(cardId),
transactions:TransactionService.getTransactionsByCardId(cardId)
};
return $q.all(promises).then(function(results){
var card=results.card;
var transactions=results.transactions||[];
card.cardNumber=EncryptionService.maskCardNumber(card.cardNumber);
var spendSummary=calculateSpendSummary(transactions);
cardCache.set(cardId,{data:card,timestamp:Date.now()});
return{card:card,spendSummary:spendSummary};
});
};
function calculateSpendSummary(transactions){
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var monthlyTransactions=transactions.filter(function(t){
var d=new Date(t.date);
return d.getMonth()===currentMonth&&d.getFullYear()===currentYear;
});
var monthlySpend=monthlyTransactions.reduce(function(sum,t){return sum+(t.amount||0);},0);
var categoryBreakdown={};
monthlyTransactions.forEach(function(t){
var cat=t.category||'Miscellaneous';
if(!categoryBreakdown[cat]){
categoryBreakdown[cat]=0;
}
categoryBreakdown[cat]+=t.amount;
});
var categoryArray=Object.keys(categoryBreakdown).map(function(cat){
return{category:cat,amount:categoryBreakdown[cat]};
});
return{
monthlySpend:monthlySpend,
categoryBreakdown:categoryArray,
transactionCount:monthlyTransactions.length
};
}
}]);
})();