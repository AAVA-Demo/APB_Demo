(function(){
'use strict';
angular.module('creditCardApp').service('TransactionFilterService',[function(){
this.applyFilters=function(transactions,criteria){
if(!transactions||!transactions.length){
return[];
}
let filtered=transactions;
if(criteria.cardIds&&criteria.cardIds.length){
filtered=filtered.filter(function(t){
return criteria.cardIds.indexOf(t.cardId)!==-1;
});
}
if(criteria.dateRange){
if(criteria.dateRange.startDate){
filtered=filtered.filter(function(t){
return new Date(t.date)>=criteria.dateRange.startDate;
});
}
if(criteria.dateRange.endDate){
filtered=filtered.filter(function(t){
return new Date(t.date)<=criteria.dateRange.endDate;
});
}
}
if(criteria.amountRange){
if(criteria.amountRange.min!==undefined){
filtered=filtered.filter(function(t){
return t.amount>=criteria.amountRange.min;
});
}
if(criteria.amountRange.max!==undefined){
filtered=filtered.filter(function(t){
return t.amount<=criteria.amountRange.max;
});
}
}
if(criteria.categories&&criteria.categories.length){
filtered=filtered.filter(function(t){
return criteria.categories.indexOf(t.category)!==-1;
});
}
if(criteria.searchText){
const search=criteria.searchText.toLowerCase();
filtered=filtered.filter(function(t){
return(t.merchantName&&t.merchantName.toLowerCase().indexOf(search)!==-1)||(t.description&&t.description.toLowerCase().indexOf(search)!==-1);
});
}
return filtered;
};
}]);
})();