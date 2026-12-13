function CreditCardModel(cardId,cardNumber,creditLimit,currentBalance,cardType){
this.cardId=cardId;
this.cardNumber=cardNumber;
this.creditLimit=creditLimit;
this.currentBalance=currentBalance;
this.cardType=cardType;
this.availableCredit=creditLimit-currentBalance;
}