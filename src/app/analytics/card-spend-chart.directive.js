(function(){
'use strict';
angular.module('app.analytics').directive('cardSpendChart',[function(){
return{
restrict:'E',
scope:{
data:'='
},
template:'<canvas id="cardSpendChart"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(item){return item.cardName;});
var amounts=newData.map(function(item){return item.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{
label:'Card-wise Spend',
data:amounts,
backgroundColor:'#2ecc71'
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
plugins:{
legend:{display:false},
tooltip:{
callbacks:{
label:function(context){
return 'Spend: ₹'+context.parsed.y.toLocaleString();
}
}
}
},
scales:{
y:{beginAtZero:true,ticks:{callback:function(value){return '₹'+value.toLocaleString();}}}
}
}
});
}
});
}
};
}]);
})();