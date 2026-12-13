(function(){
'use strict';
window.Transaction=class Transaction{constructor(data={}){this.transactionId=data.transactionId||'';this.cardId=data.cardId||'';this.date=data.date?new Date(data.date):new Date();this.amount=data.amount||0;this.category=data.category||'Miscellaneous';this.merchant=data.merchant||'';this.description=data.description||'';}};
})();