(function(){
'use strict';
angular.module('app.analytics').directive('trendChart',[function(){
return{
restrict:'E',
scope:{
data:'='
},
template:'<canvas id="trendChart"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(item){return item.month;});
var amounts=newData.map(function(item){return item.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:amounts,
borderColor:'#3498db',
backgroundColor:'rgba(52,152,219,0.1)',
tension:0.4,
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
plugins:{
legend:{display:true},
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