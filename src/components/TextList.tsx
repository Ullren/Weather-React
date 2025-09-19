export function TextList({listItems}: {listItems: string[]}) {

  const list = listItems.map((item,index) => {
    return (
      <li key={index}>
        {item}
      </li>
    );
  })

  return (
    <ol>
      {list}
    </ol>
  )
}