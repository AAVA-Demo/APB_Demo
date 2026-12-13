(function(){
'use strict';
class Transaction{
constructor(data){
this.id=data.id||'';
this.cardId=data.cardId||'';
this.amount=data.amount||0;
this.category=data.category||'Miscellaneous';
this.date=new Date(data.date||Date.now());
this.description=data.description||'';
this.merchant=data.merchant||'';
}
}
window.Transaction=Transaction;
})();