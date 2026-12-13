(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.month;});
var amounts=newData.map(function(item){return item.totalSpend;});
if(chart)chart.destroy();
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:amounts,
borderColor:'#3498db',
backgroundColor:'rgba(52,152,219,0.1)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'₹'+value;}}}]},
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
alert('Month: '+labels[index]+', Spend: ₹'+amounts[index]);
}
}
}
});
}
},true);
}
};
}]);
})();