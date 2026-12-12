(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('spendingChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="spendingChart" width="400" height="200"></canvas>',
link:function(scope,element){
scope.$watch('data',function(newData){
if(newData&&newData.categorySpend&&newData.categorySpend.length>0){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.categorySpend.map(function(d){return d.category;});
var values=newData.categorySpend.map(function(d){return d.totalAmount;});
new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending by Category',data:values,backgroundColor:'#4BC0C0'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
}
};
});
})();